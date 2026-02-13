import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home.js";
import Document from "@/pages/Document.js";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/document/:id" element={<Document />} />
      </Routes>
    </>
  );
}
