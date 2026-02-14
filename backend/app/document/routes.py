from fastapi import APIRouter, HTTPException, Depends
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from datetime import datetime
from app.database import engine

from .model import Document
from .schemas import DocumentCreate, DocumentUpdate, DocumentResponse


router = APIRouter(prefix="/documents", tags=["documents"])


async def get_session() -> AsyncSession:
    """Dependency to get database session"""
    async with AsyncSession(engine) as session:
        yield session


@router.post("", response_model=DocumentResponse)
async def create_document(
    doc: DocumentCreate, session: AsyncSession = Depends(get_session)
):
    """Create a new document"""
    db_doc = Document(title=doc.title, content=doc.content)
    session.add(db_doc)
    await session.commit()
    await session.refresh(db_doc)
    return db_doc


@router.get("/{doc_id}", response_model=DocumentResponse)
async def get_document(doc_id: str, session: AsyncSession = Depends(get_session)):
    """Get a document by ID"""
    result = await session.execute(select(Document).where(Document.id == doc_id))
    doc = result.scalars().first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return doc


@router.get("", response_model=list[DocumentResponse])
async def list_documents(session: AsyncSession = Depends(get_session)):
    """List all documents"""
    result = await session.execute(select(Document).order_by(Document.updated_at.desc()))
    return result.scalars().all()


@router.patch("/{doc_id}", response_model=DocumentResponse)
async def update_document(
    doc_id: str,
    updates: DocumentUpdate,
    session: AsyncSession = Depends(get_session),
):
    """Update a document (title and/or content)"""
    result = await session.execute(select(Document).where(Document.id == doc_id))
    db_doc = result.scalars().first()
    if not db_doc:
        raise HTTPException(status_code=404, detail="Document not found")

    if updates.title is not None:
        db_doc.title = updates.title
    if updates.content is not None:
        db_doc.content = updates.content
    
    db_doc.updated_at = datetime.utcnow()
    session.add(db_doc)
    await session.commit()
    await session.refresh(db_doc)
    return db_doc


@router.delete("/{doc_id}")
async def delete_document(doc_id: str, session: AsyncSession = Depends(get_session)):
    """Delete a document"""
    result = await session.execute(select(Document).where(Document.id == doc_id))
    db_doc = result.scalars().first()
    if not db_doc:
        raise HTTPException(status_code=404, detail="Document not found")

    await session.delete(db_doc)
    await session.commit()
    return {"message": "Document deleted"}
