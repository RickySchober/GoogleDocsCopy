from sqlmodel import SQLModel
from typing import Optional
from datetime import datetime

class DocumentCreate(SQLModel):
    """Schema for creating a document"""
    title: str
    content: str


class DocumentUpdate(SQLModel):
    """Schema for updating a document"""
    title: Optional[str] = None
    content: Optional[str] = None


class DocumentResponse(SQLModel):
    """Schema for document response"""
    id: str
    title: str
    content: str
    created_at: datetime
    updated_at: datetime
