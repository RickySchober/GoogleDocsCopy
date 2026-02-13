from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
import uuid


class Document(SQLModel, table=True):
    """Document model for storing Quill editor content"""
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    title: str
    content: str  # Stores Quill Delta JSON as string
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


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
