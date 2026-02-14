/* Simple document list page that shows all documents for the user and allows creating new documents.
 */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "@/api/client.js";

interface Document {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

const DocumentList: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/documents");
      setDocuments(response.data);
    } catch (err) {
      setError("Failed to load documents");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDocument = async () => {
    try {
      const response = await api.post("/documents", {
        title: "Untitled document",
        content: "",
      });
      navigate(`/document/${response.data.id}`);
    } catch (err) {
      setError("Failed to create document");
      console.error(err);
    }
  };

  const handleOpenDocument = (doc: Document) => {
    navigate(`/document/${doc.id}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
    });
  };

  const getPreviewText = (content: string) => {
    if (!content) return "No content";

    try {
      // Try parsing as JSON (Quill Delta format)
      const parsed = JSON.parse(content);
      if (parsed?.ops?.[0]?.insert) {
        return parsed.ops[0].insert;
      }
    } catch {
      // If not JSON, treat as HTML and strip tags
      const div = document.createElement("div");
      div.innerHTML = content;
      const text = div.textContent || div.innerText || "";
      return text.substring(0, 100) || "No content";
    }

    return "No content";
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg text-gray-600">Loading documents...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-medium text-gray-800">Documents</h1>
            <button
              onClick={handleCreateDocument}
              className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
            >
              + New document
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mx-auto mt-4 max-w-7xl px-6">
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        </div>
      )}

      {/* Documents Grid */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        {documents.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="mb-2 text-2xl font-medium text-gray-700">No documents yet</h2>
            <p className="mb-8 text-gray-500">Create your first document to get started</p>
            <button
              onClick={handleCreateDocument}
              className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Create document
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                onClick={() => handleOpenDocument(doc)}
                className="cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-lg"
              >
                <h3 className="mb-2 truncate text-lg font-medium text-gray-800">{doc.title}</h3>
                <p className="mb-3 line-clamp-3 text-sm text-gray-600">
                  {getPreviewText(doc.content)}
                </p>
                <div className="text-xs text-gray-500">Updated {formatDate(doc.updated_at)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentList;
