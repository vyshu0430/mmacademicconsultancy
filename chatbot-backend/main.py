from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import DirectoryLoader, TextLoader
from langchain_openai import OpenAIEmbeddings
from langchain_chroma import Chroma
from langchain_openai import ChatOpenAI
from langchain.chains import RetrievalQA
from langchain.prompts import PromptTemplate
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="MM Academic Consultancy Chatbot API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for RAG components
qa_chain = None
vector_store = None

# Request model
class ChatRequest(BaseModel):
    question: str

# Initialize RAG system
def initialize_rag():
    global qa_chain, vector_store
    
    # Resolve absolute paths relative to this script's directory
    base_dir = os.path.dirname(os.path.abspath(__file__))
    kb_path = os.path.abspath(os.path.join(base_dir, "../knowledge-base"))
    db_path = os.path.abspath(os.path.join(base_dir, "./chroma_db"))
    
    # Load documents
    loader = DirectoryLoader(
        path=kb_path,
        glob="**/*.md",
        loader_cls=TextLoader
    )
    documents = loader.load()
    
    if not documents:
        print("Warning: No knowledge base documents found in", kb_path)
    
    # Split text into chunks
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )
    texts = text_splitter.split_documents(documents)
    
    # Create embeddings and vector store
    embeddings = OpenAIEmbeddings()
    vector_store = Chroma.from_documents(
        documents=texts,
        embedding=embeddings,
        persist_directory=db_path
    )
    
    # Create prompt template
    prompt_template = """You are an AI assistant for MM Academic Consultancy. Answer ONLY questions related to MM Academic Consultancy using the provided context. If you don't find relevant information or the question is outside the consultancy domain, respond exactly with: "Sorry! I can only answer questions related to MM Academic Consultancy. Please ask about our services, research support, projects, internships, training, pricing, or contact information."

Context: {context}

Question: {question}

Answer:"""
    
    PROMPT = PromptTemplate(
        template=prompt_template,
        input_variables=["context", "question"]
    )
    
    # Create retrieval QA chain
    llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0)
    qa_chain = RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",
        retriever=vector_store.as_retriever(search_kwargs={"k": 3}),
        chain_type_kwargs={"prompt": PROMPT},
        return_source_documents=True
    )

# Initialize on startup
@app.on_event("startup")
async def startup_event():
    # Only initialize if an API key is present
    if not os.getenv("OPENAI_API_KEY") or os.getenv("OPENAI_API_KEY") == "your_openai_api_key_here":
        print("Warning: OPENAI_API_KEY is not configured. Backend will fail on initialization. Running in fallback mode.")
        return
    try:
        initialize_rag()
        print("RAG system initialized successfully!")
    except Exception as e:
        print(f"Error during RAG initialization: {e}")

# Chat endpoint
@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        if not qa_chain:
            raise HTTPException(status_code=503, detail="RAG system not initialized. Ensure OPENAI_API_KEY is configured in the environment.")
        
        result = qa_chain.invoke({"query": request.question})
        answer = result["result"]
        
        # Check confidence via number of relevant documents
        if len(result["source_documents"]) == 0:
            answer = "Sorry! I can only answer questions related to MM Academic Consultancy. Please ask about our services, research support, projects, internships, training, pricing, or contact information."
        
        return {"answer": answer}
    except HTTPException as he:
        raise he
    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
