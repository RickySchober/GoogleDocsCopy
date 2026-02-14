import React from "react";
import { Routes, Route } from "react-router-dom";

import Document from "@/pages/Document/Document.js";
import Home from "@/pages/Home/Home.js";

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
