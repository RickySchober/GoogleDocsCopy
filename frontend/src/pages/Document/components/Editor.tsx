import React, { useRef, useState, useEffect } from "react";
import ReactQuill, { Quill } from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

import IconButton from "../../../components/IconButton.js";

import api from "@/api/client.js";
import { pxSizes } from "@/lib/constants.js";

interface EditorProps {
  documentId?: string | null;
  initialContent?: string;
}

// Type definition for Quill size format to properly type Size.whitelist
interface QuillSizeFormat {
  whitelist: string[];
  [key: string]: any;
}

const Editor: React.FC<EditorProps> = ({ documentId = null, initialContent = "" }) => {
  const quillRef = useRef<ReactQuill>(null);
  const fontRef = useRef<HTMLSelectElement>(null);
  const [content, setContent] = useState(initialContent);
  const saveTimer = useRef<number | null>(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [zoom, setZoom] = useState<number>(1);

  // Register pixel font sizes with Quill so we can use exact px values
  useEffect(() => {
    try {
      const Size = Quill.import("formats/size") as QuillSizeFormat;
      Size.whitelist = pxSizes;
      Quill.register(Size, true);
    } catch (err) {
      // ignore if registration fails
      console.warn("Quill size registration failed:", err);
    }
  }, []);
  // Custom toolbar with Google Docs-like options
  const modules = {
    toolbar: {
      container: "#toolbar",
    },
  };

  useEffect(() => {
    if (!initialContent) {
      setContent("");
      return;
    }
    // Handle double-encoded JSON: parse once, check if it's a string, parse again
    try {
      let delta = JSON.parse(initialContent);
      // If delta.ops[0].insert is a string that looks like JSON, parse it again
      if (delta.ops && delta.ops[0] && typeof delta.ops[0].insert === "string") {
        const innerJson = delta.ops[0].insert;
        try {
          delta = JSON.parse(innerJson);
        } catch {
          // If inner parse fails, keep the outer delta as-is
        }
      }
      setContent(delta);
    } catch {
      // If not valid JSON at all, treat as HTML
      console.warn("Initial content is not valid JSON, treating as HTML");
      setContent(initialContent);
    }
  }, [initialContent]);

  // Handler functions for toolbar buttons
  const handleUndo = () => {
    quillRef.current?.getEditor().history.undo();
  };

  const handleRedo = () => {
    quillRef.current?.getEditor().history.redo();
  };

  const handleZoom = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const pct = Number(e.target.value) || 100;
    const factor = pct / 100;
    setZoom(factor);
  };

  const handleStyleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      editor.format("header", value);
    }
  };

  const handleFontChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("font", e.target.value);
    }
  };

  const handleFontSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("size", e.target.value);
    }
  };

  const increaseFontSize = () => {
    if (quillRef.current && fontRef.current) {
      const currentSize = fontRef.current.value;
      const sizeValue = parseInt(currentSize.substring(0, currentSize.length - 2));
      if (isNaN(sizeValue) || sizeValue >= 96) return; // max size
      const index = pxSizes.indexOf(`${sizeValue}px`);
      if (index !== -1 && index < pxSizes.length - 1) {
        quillRef.current.getEditor().format("size", pxSizes[index + 1]);
        fontRef.current.value = pxSizes[index + 1];
      }
    }
  };

  const decreaseFontSize = () => {
    if (quillRef.current && fontRef.current) {
      const currentSize = fontRef.current.value;
      const sizeValue = parseInt(currentSize.substring(0, currentSize.length - 2));
      if (isNaN(sizeValue) || sizeValue <= 8) return; // min size
      const index = pxSizes.indexOf(`${sizeValue}px`);
      if (index > 0) {
        quillRef.current.getEditor().format("size", pxSizes[index - 1]);
        fontRef.current.value = pxSizes[index - 1];
      }
    }
  };

  const handleBold = () => {
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const currentFormat = editor.getFormat();
      editor.format("bold", !currentFormat.bold);
    }
  };

  const handleItalic = () => {
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const currentFormat = editor.getFormat();
      editor.format("italic", !currentFormat.italic);
    }
  };

  const handleUnderline = () => {
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const currentFormat = editor.getFormat();
      editor.format("underline", !currentFormat.underline);
    }
  };

  const handleColor = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("color", "#000000");
    }
  };

  const handleHighlight = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("background", "#FFFF00");
    }
  };

  const handleBulletList = () => {
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const currentFormat = editor.getFormat();
      editor.format("list", currentFormat.list === "bullet" ? false : "bullet");
    }
  };

  const handleNumberedList = () => {
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const currentFormat = editor.getFormat();
      editor.format("list", currentFormat.list === "ordered" ? false : "ordered");
    }
  };

  const handleIndentDecrease = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("indent", "-1");
    }
  };

  const handleIndentIncrease = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("indent", "+1");
    }
  };

  const handleAlignLeft = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("align", "");
    }
  };

  const handleAlignCenter = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("align", "center");
    }
  };

  const handleAlignRight = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("align", "right");
    }
  };

  const handleAlignJustify = () => {
    if (quillRef.current) {
      quillRef.current.getEditor().format("align", "justify");
    }
  };
  const handleClearFormatting = () => {
    if (quillRef.current) {
      quillRef.current
        .getEditor()
        .removeFormat(
          quillRef.current.getEditor().getSelection()?.index || 0,
          quillRef.current.getEditor().getSelection()?.length || 0
        );
    }
  };
  const formats = [
    "header",
    "font",
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "script",
    "list",
    "indent",
    "align",
    "direction",
    "blockquote",
    "code-block",
    "link",
    "image",
    "video",
  ];

  // Debounced save
  const scheduleSave = (value: string) => {
    if (!documentId) return;
    if (saveTimer.current) {
      window.clearTimeout(saveTimer.current);
    }
    saveTimer.current = window.setTimeout(async () => {
      try {
        // Save Delta (JSON format) instead of HTML to preserve all formatting including font size
        const delta = quillRef.current?.getEditor().getContents();
        const deltaJson = JSON.stringify(delta);
        await api.patch(`/documents/${documentId}`, { content: deltaJson });
        console.log("Document content saved (Delta JSON)");
      } catch (err) {
        console.error("Failed to save content:", err);
      }
    }, 1000);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Custom Toolbar */}
      <div className="sticky mx-8 flex h-20 items-center justify-start gap-5 rounded-full bg-[#f0f4f9] px-6">
        {/* Undo/Redo */}
        <div className="flex items-center border-r-2 border-gray-300 pr-2">
          <IconButton icon="search" hoverText="Search the Menu (Ctrl+/)" />
          <IconButton icon="undo" hoverText="Undo (Ctrl+Z)" onClick={handleUndo} />
          <IconButton icon="redo" hoverText="Redo (Ctrl+Y)" onClick={handleRedo} />
          <IconButton icon="print" hoverText="Print (Ctrl+P)" />
          <IconButton icon="spellcheck" hoverText="Spelling and grammar (Ctrl+Alt+X)" />
          <IconButton icon="imagesearch_roller" hoverText="Paint (Ctrl+Shift+P)" />
          {/* Zoom */}
          <select
            onChange={handleZoom}
            defaultValue="100"
            className="rounded border-0 py-1 pl-1 pr-6 text-3xl hover:bg-gray-200 focus:ring-4 focus:ring-blue-600"
          >
            <option value="50">50%</option>
            <option value="75">75%</option>
            <option value="90">90%</option>
            <option value="100">100%</option>
            <option value="125">125%</option>
            <option value="150">150%</option>
            <option value="200">200%</option>
          </select>
        </div>

        {/* Styles */}
        <div className="flex items-center border-r-2 border-gray-300 pr-2">
          <select
            onChange={handleStyleChange}
            className="rounded border-0 py-1 pl-1 pr-6 text-3xl hover:bg-gray-200 focus:ring-4 focus:ring-blue-600"
          >
            <option value="">Normal text</option>
            <option value="1">Title</option>
            <option value="2">Subtitle</option>
            <option value="3">Heading 1</option>
            <option value="4">Heading 2</option>
            <option value="5">Heading 3</option>
          </select>
        </div>

        {/* Font family */}
        <div className="flex items-center border-r-2 border-gray-300 pr-2">
          <select
            onChange={handleFontChange}
            className="max-w-[180px] rounded border-0 py-1 pl-1 pr-6 text-3xl hover:bg-gray-200 focus:ring-4 focus:ring-blue-600"
          >
            <option value="">Arial</option>
            <option value="serif">Times New Roman</option>
            <option value="monospace">Courier New</option>
            <option value="sans-serif">Sans Serif</option>
          </select>
        </div>

        {/* Font size */}
        <div className="flex items-center border-r-2 border-gray-300 pr-2">
          <IconButton icon="remove" hoverText="Decrease font size" onClick={decreaseFontSize} />
          <select
            onChange={handleFontSizeChange}
            className="rounded border-0 py-1 pl-1 pr-6 text-3xl hover:bg-gray-200 focus:ring-4 focus:ring-blue-600"
            defaultValue="11px"
            ref={fontRef}
          >
            <option value="8px">8</option>
            <option value="9px">9</option>
            <option value="10px">10</option>
            <option value="11px">11</option>
            <option value="12px">12</option>
            <option value="13px">13</option>
            <option value="14px">14</option>
            <option value="15px">15</option>
            <option value="16px">16</option>
            <option value="18px">18</option>
            <option value="20px">20</option>
            <option value="22px">22</option>
            <option value="24px">24</option>
            <option value="26px">26</option>
            <option value="28px">28</option>
            <option value="32px">32</option>
            <option value="36px">36</option>
            <option value="48px">48</option>
            <option value="72px">72</option>
            <option value="96px">96</option>
          </select>
          <IconButton icon="add" hoverText="Increase font size" onClick={increaseFontSize} />
        </div>

        {/* Text formatting */}
        <div className="flex items-center border-r-2 border-gray-300 pr-2">
          <IconButton icon="format_bold" hoverText="Bold (Ctrl+B)" onClick={handleBold} />
          <IconButton icon="format_italic" hoverText="Italic (Ctrl+I)" onClick={handleItalic} />
          <IconButton
            icon="format_underlined"
            hoverText="Underline (Ctrl+U)"
            onClick={handleUnderline}
          />
          <IconButton icon="format_color_text" hoverText="Text color" onClick={handleColor} />
          <IconButton icon="border_color" hoverText="Highlight color" onClick={handleHighlight} />
        </div>

        {/* Link & Insert */}
        <div className="flex items-center space-x-1 border-r border-gray-300 pr-2">
          <IconButton icon="link" hoverText="Insert link (Ctrl+K)" className="ql-link" />
          <IconButton icon="add_comment" hoverText="Insert comment (Ctrl+Alt+M)" />
          <IconButton icon="image" hoverText="Insert image" />
        </div>
        {/* More options (three dots) */}
        <div className="relative">
          <IconButton
            icon="more_vert"
            hoverText="More options"
            onClick={() => setShowMoreOptions(!showMoreOptions)}
          />

          {/* Dropdown menu: horizontal row placed under the three-dots button */}
          {showMoreOptions && (
            <div className="absolute right-0 top-full z-50 mt-2 w-max rounded-md bg-[#f0f4f9] p-2 shadow-lg">
              <div className="flex items-center space-x-2">
                <IconButton
                  icon="format_align_left"
                  hoverText="Align left (Ctrl+Shift+L)"
                  onClick={handleAlignLeft}
                />
                <IconButton
                  icon="format_align_center"
                  hoverText="Align center (Ctrl+Shift+E)"
                  onClick={handleAlignCenter}
                />
                <IconButton
                  icon="format_align_right"
                  hoverText="Align right (Ctrl+Shift+R)"
                  onClick={handleAlignRight}
                />
                <IconButton
                  icon="format_align_justify"
                  hoverText="Justify (Ctrl+Shift+J)"
                  onClick={handleAlignJustify}
                />
                <IconButton icon="format_line_spacing" hoverText="Line spacing" />
                <IconButton
                  icon="format_list_bulleted"
                  hoverText="Bulleted list (Ctrl+Shift+8)"
                  onClick={handleBulletList}
                />
                <IconButton
                  icon="format_list_numbered"
                  hoverText="Numbered list (Ctrl+Shift+7)"
                  onClick={handleNumberedList}
                />
                <IconButton
                  icon="format_indent_decrease"
                  hoverText="Decrease indent (Ctrl+[)"
                  onClick={handleIndentDecrease}
                />
                <IconButton
                  icon="format_indent_increase"
                  hoverText="Increase indent (Ctrl+])"
                  onClick={handleIndentIncrease}
                />
                <IconButton
                  icon="format_clear"
                  hoverText="Clear formatting (Ctrl+\)"
                  onClick={handleClearFormatting}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Editor Container */}
      <div className="mt-15 mx-8 flex-1 overflow-auto bg-gray-100 py-8">
        <div
          className="mx-auto min-h-[1056px] max-w-[1600px] bg-white p-24 shadow-lg"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top left",
            width: `${100 / zoom}%`,
          }}
        >
          <ReactQuill
            ref={quillRef}
            theme="snow"
            value={content}
            onChange={(val: string) => {
              setContent(val);
              scheduleSave(val);
            }}
            modules={modules}
            formats={formats}
            placeholder=""
            className="custom-quill"
          />
        </div>
      </div>
    </div>
  );
};

export default Editor;
