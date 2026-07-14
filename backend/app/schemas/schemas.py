from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, Any, Dict, List

# Inquiry schemas
class InquiryCreate(BaseModel):
    name: str = Field(..., max_length=100, description="Full Name")
    email: EmailStr = Field(..., description="Valid email address")
    phone: str = Field(..., min_length=10, max_length=20, description="Contact phone number")
    course: str = Field(..., max_length=100, description="Topic or course of interest")
    message: str = Field(..., min_length=1, description="Message content")

class InquiryResponse(InquiryCreate):
    id: int
    created_at: datetime
    status: str

    class Config:
        from_attributes = True

# Lead schemas
class LeadUpdate(BaseModel):
    status: Optional[str] = Field(None, max_length=20)
    notes: Optional[str] = None

class LeadResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str
    course: str
    message: str
    status: str
    notes: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Analytics schemas
class AnalyticsResponse(BaseModel):
    id: int
    event_type: str
    payload: Optional[Dict[str, Any]]
    ip_address: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

# Auth schemas
class LoginRequest(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

# Chat schemas
class ChatRequest(BaseModel):
    message: str
    history: Optional[List[Dict[str, str]]] = None

class ChatResponse(BaseModel):
    reply: str
    suggestions: Optional[List[str]] = None
    action: Optional[str] = None


# Knowledge Chunk schemas
class KnowledgeChunkCreate(BaseModel):
    chunk_id: str = Field(..., max_length=100, description="Unique identifier for chunk")
    category: str = Field(..., max_length=100, description="Knowledge category")
    title: str = Field(..., max_length=200, description="Document or chunk title")
    content: str = Field(..., description="Details and contents")

class KnowledgeChunkUpdate(BaseModel):
    category: Optional[str] = Field(None, max_length=100)
    title: Optional[str] = Field(None, max_length=200)
    content: Optional[str] = None

class KnowledgeChunkResponse(KnowledgeChunkCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True



