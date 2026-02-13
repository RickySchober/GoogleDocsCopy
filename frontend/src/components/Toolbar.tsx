import React, { useState, useRef, useEffect } from "react";

import api from "@/api/client.js";
import Button from "@/components/Button.js";
import IconButton from "@/components/IconButton.js";
import { useOnClickOutside } from "@/lib/hooks.js";
import icon from "/docicon.png";

interface ToolbarProps {
  documentId?: string | null;
  initialTitle?: string;
  onSave?: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({
  documentId = null,
  initialTitle = "Untitled document",
  onSave,
}) => {
  const [documentTitle, setDocumentTitle] = useState(initialTitle);
  const inputRef = useOnClickOutside(() => {
    if (documentTitle === "") setDocumentTitle("Untitled document");
  });
  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.width = documentTitle.length * 19 + 10 + "px";
      console.log("Adjusted input width to", inputRef.current.style.width);
    }
  }, [documentTitle]);

  // keep local title in sync when initialTitle changes (e.g. after fetch)
  useEffect(() => {
    setDocumentTitle(initialTitle || "Untitled document");
  }, [initialTitle]);

  // Debounced save for title
  const scheduleSave = (title: string) => {
    if (!documentId) return;
    if (saveTimer.current) {
      window.clearTimeout(saveTimer.current);
    }
    saveTimer.current = window.setTimeout(async () => {
      try {
        await api.patch(`/documents/${documentId}`, { title });
      } catch (err) {
        console.error("Failed to save title:", err);
      }
    }, 1000);
  };
  return (
    <div className="h-30 sticky mt-3 flex items-center justify-between">
      {/* Left side - Document icon, title, and action icons */}
      <div className="flex min-w-0 flex-1 items-center space-x-3">
        {/* Google Docs icon */}
        <img
          src={icon}
          alt="M"
          className="ml-4 inline-block h-28 w-28 object-contain p-5 hover:bg-gray-300"
        />

        {/* Document title and action icons */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center space-x-3">
            <input
              ref={inputRef}
              type="text"
              value={documentTitle}
              onChange={(e) => {
                const v = e.target.value;
                setDocumentTitle(v);
                scheduleSave(v);
              }}
              onBlur={() => {
                // immediate save on blur
                if (documentId) {
                  if (saveTimer.current) window.clearTimeout(saveTimer.current);
                  api
                    .patch(`/documents/${documentId}`, { title: documentTitle })
                    .catch((err) => console.error("Failed to save title:", err));
                }
              }}
              className="-ml-3 overflow-hidden text-ellipsis whitespace-nowrap rounded-md border-4 border-transparent bg-transparent px-1.5 text-4xl text-black outline-none transition-shadow hover:shadow-[0_0_0_2px_rgb(75,85,99)] focus:shadow-[0_0_0_4px_rgb(29,78,216)]"
              placeholder="Untitled document"
            />

            {/* Star, folder, and cloud icons */}
            <div className="flex items-center space-x-1">
              <IconButton icon="star" hoverText="Star" variant="circle" />
              {/* Folder icon */}
              <IconButton icon="drive_file_move" hoverText="Move" variant="circle" />

              {/* Cloud icon */}
              <IconButton icon="cloud_done" hoverText="See Document Status" variant="circle" />
            </div>
          </div>

          {/* Menu bar */}
          <div className="-ml-3 mt-0.5 flex items-center">
            <Button variant="toolbar">File</Button>
            <Button variant="toolbar">Edit</Button>
            <Button variant="toolbar">View</Button>
            <Button variant="toolbar">Insert</Button>
            <Button variant="toolbar">Format</Button>
            <Button variant="toolbar">Tools</Button>
            <Button variant="toolbar">Extensions</Button>
            <Button variant="toolbar">Help</Button>
          </div>
        </div>
      </div>

      {/* Right side - History, Comments, Meet, and Share button */}
      <div className="flex items-center space-x-2 px-4">
        {/* History icon */}
        <IconButton icon="history" hoverText="History" variant="circle" />

        {/* Comments icon */}
        <IconButton icon="comment" hoverText="Comments" variant="circle" />

        {/* Meet icon with dropdown */}
        <IconButton icon="video_call" hoverText="Meet" variant="circle" />

        {/* Share button */}
        <button
          onClick={onSave}
          className="flex items-center space-x-2 rounded-full bg-[#c2e7ff] px-6 py-2.5 font-medium text-[#001d35] transition-colors hover:bg-[#aeddff]"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <span>Share</span>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
