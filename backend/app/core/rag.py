import os
import re
import json
import math
import urllib.request
import urllib.error
import logging
from sqlalchemy.orm import Session
from app.models.models import KnowledgeChunk

logger = logging.getLogger("rag_service")

# 1. Rich Hardcoded Fallback Knowledge Base representing MM Academic Consultancy
KNOWLEDGE_BASE = [
    {
        "id": "about",
        "category": "Company Profile",
        "title": "About MM Academic Consultancy",
        "content": "MM Academic Consultancy is a premier academic mentoring organization with over 10 years of experience. We help research scholars, PhD candidates, postgraduates, and professors achieve their research goals. Our services bridge the gap between complex technical implementation (coding, simulation) and academic writing/publications (SCI, Scopus, IEEE). The mission of the organization is to empower scholars with top-tier research methodologies, tools, and publication guidance, steering them towards scientific breakthroughs."
    },
    {
        "id": "services_phd",
        "category": "Services",
        "title": "PhD Dissertation Assistance",
        "content": "We offer end-to-end PhD assistance. This includes topic selection, research proposal (synopsis) development, literature review synthesis, experimental design, algorithmic implementations, and full thesis/dissertation structuring. Our domain specialists guide scholars through every stage to ensure rigorous academic standards."
    },
    {
        "id": "services_writing",
        "category": "Services",
        "title": "Research Paper Writing & Publications",
        "content": "We prepare premium academic manuscripts aligned with top indexing standards such as SCI (Science Citation Index), Scopus, IEEE Transactions, Springer, Elsevier, and Taylor & Francis. We help scholars structure their technical ideas, draft clear academic prose, address reviewer comments, and guide editorial correspondence."
    },
    {
        "id": "services_mtech_ieee",
        "category": "Services",
        "title": "M.Tech and IEEE Projects",
        "content": "We provide end-to-end implementation and guidance for M.Tech and IEEE project simulations. We translate latest research transaction papers into working source code, simulation configurations, and physical designs across emerging engineering branches like AI, Machine Learning, Deep Learning, Cloud Computing, Cyber Security, and IoT."
    },
    {
        "id": "services_plagiarism",
        "category": "Services",
        "title": "Plagiarism Removal and Quality Verification",
        "content": "Every deliverable undergoes strict checks. We offer plagiarism reduction services, performing high-quality rewriting and technical rephrasing to bring similarity index scores below 10% while preserving the exact mathematical and scientific concepts."
    },
    {
        "id": "services_analysis",
        "category": "Services",
        "title": "Data Analysis & Statistical Tools",
        "content": "We offer rigorous statistical data processing and analysis. We utilize premium tools including Python, MATLAB, R, SPSS, AMOS, NS3, HFSS, and CST to build robust mathematical model simulations and validate experimental parameters."
    },
    {
        "id": "technologies",
        "category": "Expertise",
        "title": "Technical Expertise and Tools",
        "content": "Our team possesses deep technical expertise in cutting-edge domains: Artificial Intelligence (NLP, Computer Vision), Machine Learning (regression, feature engineering), Deep Learning (CNNs, RNNs, LSTMs, Transformers, GANs) using PyTorch and TensorFlow, Cloud Computing (AWS, Fog Computing, IoT load balancing), Cyber Security (cryptography, blockchain, IDS simulation), and Full-Stack Web/Mobile Application Development."
    },
    {
        "id": "why_choose_us",
        "category": "Advantages",
        "title": "Why Choose MM Academic Consultancy?",
        "content": "We stand out because of: 1) Experienced Subject Experts and PhD Guides; 2) 100% original work customized from scratch; 3) Verifiable Turnitin/plagiarism reports showing <10% similarity; 4) Dynamic 24/7 advisory channels; 5) Milestone-based flexible pricing; 6) Strict confidentiality secured via Non-Disclosure Agreements (NDAs); 7) On-time delivery guarantees."
    },
    {
        "id": "process",
        "category": "Methodology",
        "title": "Our Step-by-Step Consulting Process",
        "content": "Our workflow consists of 7 clear steps: 1) One-on-one expert Consultation; 2) Requirement Analysis (IEEE references & dataset verification); 3) Research Planning (roadmap & synopsis drafting); 4) Core Development (simulation coding & testing); 5) Rigorous Quality Review (plagiarism and syntax checks); 6) Document Delivery (code, thesis drafts, walkthrough manuals); 7) Ongoing Support (revisions, defense slides prep, reviewer feedback response)."
    },
    {
        "id": "pricing",
        "category": "Policies",
        "title": "Pricing, Billing and Payments",
        "content": "Pricing is structured transparently and customized to each student's specific project scope and complexity. We use a milestone-based billing plan tailored to research scholar budgets, meaning you only pay for completed and approved phases. Contact us to receive a personalized quote."
    },
    {
        "id": "timeline",
        "category": "Policies",
        "title": "Turnaround Times and Deadlines",
        "content": "Timeline depends on requirements and topic complexity. Typically, shorter milestones like literature review drafts or proposals take 7-10 working days, whereas complete research paper preparation, simulation development, and full thesis reports take between 2 to 4 weeks. We always adhere rigidly to deadlines."
    },
    {
        "id": "contact_info",
        "category": "Contact",
        "title": "Contact Information and Working Hours",
        "content": "You can reach MM Academic Consultancy via Email: info@mmacademicconsultancy.com, or Call/WhatsApp: +91 98765 43210. Our office is located at Premium Plaza, Bangalore, Karnataka, India. Our working hours are Monday to Saturday: 9:00 AM - 6:00 PM (Closed on Sundays)."
    },
    {
        "id": "consultation_booking",
        "category": "Contact",
        "title": "How to Book a Consultation",
        "content": "Scholars can book a consultation session by filling out the Inquiry Form at the bottom of our page, sending an email to info@mmacademicconsultancy.com, or calling +91 98765 43210. Once submitted, our coordinator will schedule a session with a domain specialist within 24 hours."
    }
]

# 2. Pure Python TF-IDF Cosine Similarity Search Engine (RAG Retriever)
def tokenize(text):
    text = text.lower()
    text = re.sub(r'[^a-z0-9\s]', '', text)
    return [word for word in text.split() if len(word) > 2]

STOPWORDS = {
    'the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'to', 'in', 'of', 'for', 
    'with', 'about', 'how', 'do', 'you', 'your', 'i', 'we', 'they', 'our', 'us', 
    'can', 'will', 'would', 'should', 'are', 'was', 'were', 'been', 'has', 'have'
}

def retrieve_context(query: str, top_k: int = 2, db: Session = None) -> list:
    # 1. Fetch chunks from database if db session is active
    docs = []
    if db is not None:
        try:
            db_chunks = db.query(KnowledgeChunk).all()
            if db_chunks:
                docs = [
                    {
                        "id": chunk.chunk_id,
                        "category": chunk.category,
                        "title": chunk.title,
                        "content": chunk.content
                    }
                    for chunk in db_chunks
                ]
        except Exception as e:
            logger.error(f"Error querying database for knowledge chunks: {str(e)}")

    # 2. Fall back to hardcoded corpus if DB is empty
    if not docs:
        docs = KNOWLEDGE_BASE

    query_tokens = [t for t in tokenize(query) if t not in STOPWORDS]
    if not query_tokens:
        return docs[:top_k]

    # Precompute documents tokens
    doc_tokens_list = []
    for doc in docs:
        full_text = f"{doc['title']} {doc['category']} {doc['content']}"
        tokens = [t for t in tokenize(full_text) if t not in STOPWORDS]
        doc_tokens_list.append(tokens)

    # Compute IDF
    all_tokens = set()
    for tokens in doc_tokens_list:
        all_tokens.update(tokens)
    all_tokens.update(query_tokens)

    num_docs = len(docs)
    idf = {}
    for term in all_tokens:
        doc_count = sum(1 for tokens in doc_tokens_list if term in tokens)
        idf[term] = math.log((1 + num_docs) / (1 + doc_count)) + 1

    # Represent documents as vectors
    doc_vectors = []
    for tokens in doc_tokens_list:
        vector = {}
        for term in tokens:
            vector[term] = vector.get(term, 0) + 1
        for term in vector:
            vector[term] = vector[term] * idf[term]
        doc_vectors.append(vector)

    # Represent query as a vector
    query_vector = {}
    for term in query_tokens:
        query_vector[term] = query_vector.get(term, 0) + 1
    for term in query_vector:
        query_vector[term] = query_vector[term] * idf.get(term, 1.0)

    # Calculate Cosine Similarity
    scores = []
    for doc_idx, doc_vector in enumerate(doc_vectors):
        dot_product = sum(query_vector.get(term, 0) * doc_vector.get(term, 0) for term in query_vector)
        q_magnitude = math.sqrt(sum(val ** 2 for val in query_vector.values()))
        d_magnitude = math.sqrt(sum(val ** 2 for val in doc_vector.values()))

        if q_magnitude == 0 or d_magnitude == 0:
            score = 0.0
        else:
            score = dot_product / (q_magnitude * d_magnitude)
        
        scores.append((score, docs[doc_idx]))

    scores.sort(key=lambda x: x[0], reverse=True)
    return [doc for score, doc in scores[:top_k]]

# 3. Gemini API Client via standard Python urllib
def call_gemini_api(api_key: str, prompt: str) -> str:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"
    payload = {
        "contents": [
            {
                "parts": [
                    {"text": prompt}
                ]
            }
        ],
        "generationConfig": {
            "temperature": 0.3,
            "maxOutputTokens": 400
        }
    }
    
    req_body = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=req_body,
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            res_body = response.read().decode("utf-8")
            res_data = json.loads(res_body)
            candidates = res_data.get("candidates", [])
            if candidates:
                parts = candidates[0].get("content", {}).get("parts", [])
                if parts:
                    return parts[0].get("text", "").strip()
            return ""
    except Exception as e:
        logger.error(f"Error querying Gemini API: {str(e)}")
        return ""

# 4. Smart Offline Response Fallback Generator
def generate_offline_response(query: str, retrieved_docs: list) -> str:
    if not retrieved_docs:
        return "I apologize, but I couldn't find specific information regarding that request. Please contact our support team at info@mmacademicconsultancy.com or +91 98765 43210 for direct assistance."

    main_doc = retrieved_docs[0]
    
    greetings = ["hello", "hi", "hey", "good morning", "good afternoon", "greetings"]
    is_greeting = any(g in query.lower().split() for g in greetings)
    if is_greeting:
        return (
            "Hello! Welcome to MM Academic Consultancy. I am your academic research assistant. "
            "I can guide you on PhD dissertation planning, research paper writing, simulation coding, "
            "plagiarism removal, and publications (SCI/Scopus). How can I assist with your research goals today?"
        )

    reply = f"Here is the details regarding **{main_doc['title']}**:\n\n{main_doc['content']}"
    
    if len(retrieved_docs) > 1:
        other_doc = retrieved_docs[1]
        reply += f"\n\nAdditionally, you might find this information on **{other_doc['title']}** useful:\n\n{other_doc['content']}"

    reply += "\n\n*If you have specific project details, feel free to fill out the Inquiry Form below or contact us directly.*"
    return reply

# 5. Core RAG Processor
def query_rag(user_message: str, history: list = None, db: Session = None) -> dict:
    contact_keywords = [
        "book", "consultation", "contact", "inquiry", "submit", "hire", "phone", 
        "email", "address", "where are you", "office", "call", "appointment", "register"
    ]
    trigger_action = False
    lower_msg = user_message.lower()
    
    if any(keyword in lower_msg for keyword in contact_keywords):
        trigger_action = True

    # Retrieve documents (optionally using the DB connection)
    retrieved_docs = retrieve_context(user_message, top_k=2, db=db)

    # Look for Gemini API key
    gemini_api_key = os.environ.get("GEMINI_API_KEY")

    reply_text = ""
    if gemini_api_key:
        context_str = "\n\n".join([f"--- Chunk Title: {doc['title']} ---\n{doc['content']}" for doc in retrieved_docs])
        
        system_prompt = (
            "You are the expert Academic AI Assistant for MM Academic Consultancy. "
            "Your job is to answer user queries politely and professionally. "
            "Base your answer strictly on the provided context. If the context does not contain the answer, "
            "instruct the user to contact the office via email at info@mmacademicconsultancy.com or phone at +91 98765 43210. "
            "Keep the response brief, formatted in clean markdown, and highly helpful.\n\n"
            f"Here is the context:\n{context_str}\n\n"
            f"User message: {user_message}"
        )
        
        reply_text = call_gemini_api(gemini_api_key, system_prompt)
        
    if not reply_text:
        reply_text = generate_offline_response(user_message, retrieved_docs)

    suggestions = [
        "Tell me about PhD Help",
        "Plagiarism Removal",
        "Implementation Tools",
        "Book a Consultation"
    ]
    main_doc_id = retrieved_docs[0]["id"] if retrieved_docs else ""
    if "pricing" in lower_msg or "price" in lower_msg or "cost" in lower_msg:
        suggestions = ["How to Book a Consultation", "PhD Dissertation Help", "Plagiarism Removal", "Contact Details"]
    elif "plagiarism" in main_doc_id:
        suggestions = ["What tools do you use?", "How to book a consultation", "PhD Dissertation Help"]
    elif "contact" in main_doc_id or "consultation" in main_doc_id:
        suggestions = ["Tell me about Services", "Methodology", "Pricing Plans"]

    action = "trigger_contact_form" if trigger_action else None

    return {
        "reply": reply_text,
        "suggestions": suggestions,
        "action": action
    }
