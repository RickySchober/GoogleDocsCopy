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