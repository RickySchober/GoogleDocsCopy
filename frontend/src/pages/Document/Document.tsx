import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Editor from "./components/Editor.js";
import Toolbar from "./components/Toolbar.js";

import api from "@/api/client.js";

const Document: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("Untitled document");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!id) return;
    fetchDocument();
  }, [id]);

  const fetchDocument = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/documents/${id}`);
      setTitle(response.data.title);
      setContent(response.data.content || "");
    } catch (err) {
      console.error("Failed to load document:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg text-gray-600">Loading document...</div>
      </div>
    );
  }
  return (
    <div className="h-screen w-full bg-white pt-1">
      <Toolbar documentId={id} initialTitle={title} />
      <Editor documentId={id} initialContent={content} />
    </div>
  );
};
export default Document;
