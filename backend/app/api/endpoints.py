from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks, Request, status
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from sqlalchemy import func

from app.core.database import get_db
from app.models.models import Inquiry, Lead, AnalyticsEntry, KnowledgeChunk
from app.schemas.schemas import (
    InquiryCreate, InquiryResponse,
    LeadResponse, LeadUpdate,
    AnalyticsResponse,
    LoginRequest, TokenResponse,
    ChatRequest, ChatResponse,
    KnowledgeChunkCreate, KnowledgeChunkUpdate, KnowledgeChunkResponse,
)
from app.core.mail import send_inquiry_emails
from app.core.security import verify_password, create_access_token, get_current_user
from app.core.rag import query_rag


router = APIRouter()


# ─────────────────────────────────────────────────────────────────────────────
# Inquiry Endpoint
# ─────────────────────────────────────────────────────────────────────────────
@router.post("/inquiry", response_model=InquiryResponse, status_code=201)
def create_inquiry(
    inquiry_in: InquiryCreate,
    request: Request,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    try:
        # 1. Save Inquiry record to DB
        db_inquiry = Inquiry(
            name=inquiry_in.name,
            email=inquiry_in.email,
            phone=inquiry_in.phone,
            course=inquiry_in.course,
            message=inquiry_in.message
        )
        db.add(db_inquiry)
        db.commit()
        db.refresh(db_inquiry)

        # 2. Save/Update Lead record to DB (Lead Service)
        db_lead = Lead(
            name=inquiry_in.name,
            email=inquiry_in.email,
            phone=inquiry_in.phone,
            course=inquiry_in.course,
            message=inquiry_in.message,
            status="New"
        )
        db.add(db_lead)
        db.commit()

        # 3. Log Analytics Event (Analytics Service)
        client_host = request.client.host if request.client else "unknown"
        db_analytics = AnalyticsEntry(
            event_type="inquiry_submitted",
            payload={
                "inquiry_id": db_inquiry.id,
                "course": inquiry_in.course,
                "email_domain": inquiry_in.email.split("@")[-1]
            },
            ip_address=client_host
        )
        db.add(db_analytics)
        db.commit()

        # 4. Trigger Email notification in background task (Email Service)
        background_tasks.add_task(
            send_inquiry_emails,
            scholar_name=inquiry_in.name,
            scholar_email=inquiry_in.email,
            course=inquiry_in.course,
            message=inquiry_in.message
        )

        return db_inquiry

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred while processing your request: {str(e)}"
        )


# ─────────────────────────────────────────────────────────────────────────────
# Auth Endpoint
# ─────────────────────────────────────────────────────────────────────────────
@router.post("/login", response_model=TokenResponse)
def login(login_in: LoginRequest):
    is_valid_user = (
        login_in.email == "admin@mmacademicconsultancy.com" and
        verify_password(login_in.password, "$2b$12$4v0P/fI5Kj2/gW8T04c3K.kP7m3jCqLshsSveGz1H9Qe1yJd6cRuy")
    )
    if not is_valid_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect email or password"
        )
    access_token = create_access_token(subject=login_in.email)
    return {"access_token": access_token, "token_type": "bearer"}


# ─────────────────────────────────────────────────────────────────────────────
# Leads Endpoints
# ─────────────────────────────────────────────────────────────────────────────
@router.get("/leads", response_model=List[LeadResponse])
def get_leads(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    try:
        leads = db.query(Lead).order_by(Lead.created_at.desc()).all()
        return leads
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.patch("/leads/{lead_id}", response_model=LeadResponse)
def update_lead(
    lead_id: int,
    lead_update: LeadUpdate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    db_lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not db_lead:
        raise HTTPException(status_code=404, detail="Lead not found")

    update_data = lead_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_lead, key, value)

    try:
        db.commit()
        db.refresh(db_lead)
        return db_lead
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


# ─────────────────────────────────────────────────────────────────────────────
# Analytics Endpoint
# ─────────────────────────────────────────────────────────────────────────────
@router.get("/analytics", response_model=Dict[str, Any])
def get_analytics_metrics(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    try:
        total_inquiries = db.query(func.count(Inquiry.id)).scalar()
        total_leads = db.query(func.count(Lead.id)).scalar()

        leads_by_status = db.query(
            Lead.status, func.count(Lead.id)
        ).group_by(Lead.status).all()

        status_counts = {s: count for s, count in leads_by_status}

        return {
            "total_inquiries": total_inquiries,
            "total_leads": total_leads,
            "leads_by_status": status_counts
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ─────────────────────────────────────────────────────────────────────────────
# AI Chat Endpoint (RAG-backed)
# ─────────────────────────────────────────────────────────────────────────────
@router.post("/chat", response_model=ChatResponse)
def chat_assistant(chat_in: ChatRequest, db: Session = Depends(get_db)):
    """
    Process a user chat message through the RAG pipeline.
    Retrieves relevant knowledge chunks from the database (with constants fallback)
    and synthesizes a grounded response using Gemini or offline rules engine.
    """
    try:
        result = query_rag(chat_in.message, history=chat_in.history, db=db)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred in the assistant bot: {str(e)}"
        )


# ─────────────────────────────────────────────────────────────────────────────
# Knowledge Base CRUD Endpoints (Admin-protected)
# ─────────────────────────────────────────────────────────────────────────────
@router.get("/chat/knowledge", response_model=List[KnowledgeChunkResponse])
def get_knowledge_chunks(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    """Return all active RAG knowledge chunks stored in the database."""
    try:
        chunks = db.query(KnowledgeChunk).order_by(KnowledgeChunk.created_at.asc()).all()
        return chunks
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/chat/knowledge", response_model=KnowledgeChunkResponse, status_code=201)
def create_knowledge_chunk(
    chunk_in: KnowledgeChunkCreate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    """Create a new RAG knowledge chunk and persist it to the database."""
    # Ensure chunk_id is unique
    existing = db.query(KnowledgeChunk).filter(KnowledgeChunk.chunk_id == chunk_in.chunk_id).first()
    if existing:
        raise HTTPException(
            status_code=409,
            detail=f"A knowledge chunk with chunk_id '{chunk_in.chunk_id}' already exists."
        )
    try:
        db_chunk = KnowledgeChunk(
            chunk_id=chunk_in.chunk_id,
            category=chunk_in.category,
            title=chunk_in.title,
            content=chunk_in.content,
        )
        db.add(db_chunk)
        db.commit()
        db.refresh(db_chunk)
        return db_chunk
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/chat/knowledge/{chunk_id}", response_model=KnowledgeChunkResponse)
def update_knowledge_chunk(
    chunk_id: str,
    chunk_update: KnowledgeChunkUpdate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    """Update an existing RAG knowledge chunk by its string chunk_id."""
    db_chunk = db.query(KnowledgeChunk).filter(KnowledgeChunk.chunk_id == chunk_id).first()
    if not db_chunk:
        raise HTTPException(status_code=404, detail=f"Knowledge chunk '{chunk_id}' not found.")

    update_data = chunk_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_chunk, key, value)

    try:
        db.commit()
        db.refresh(db_chunk)
        return db_chunk
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/chat/knowledge/{chunk_id}", status_code=204)
def delete_knowledge_chunk(
    chunk_id: str,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    """Delete a RAG knowledge chunk by its string chunk_id."""
    db_chunk = db.query(KnowledgeChunk).filter(KnowledgeChunk.chunk_id == chunk_id).first()
    if not db_chunk:
        raise HTTPException(status_code=404, detail=f"Knowledge chunk '{chunk_id}' not found.")
    try:
        db.delete(db_chunk)
        db.commit()
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
