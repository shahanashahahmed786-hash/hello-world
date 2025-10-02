"use client"

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react"

type EditorProps = {
  initialHTML?: string
  onChange?: (html: string) => void
}

export type RichTextEditorRef = {
  getHTML: () => string
  setHTML: (html: string) => void
  clear: () => void
}

const FONT_SIZE_MAP: Record<string, string> = {
  "10": "1",
  "13": "2",
  "16": "3",
  "18": "4",
  "24": "5",
  "32": "6",
  "48": "7",
}

export const RichTextEditor = forwardRef<RichTextEditorRef, EditorProps>(function Editor(
  { initialHTML = "", onChange },
  ref,
) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [currentColor, setCurrentColor] = useState("#111111")
  const [currentBg, setCurrentBg] = useState("#ffffff")
  const [fontSize, setFontSize] = useState("16")

  useImperativeHandle(ref, () => ({
    getHTML: () => editorRef.current?.innerHTML || "",
    setHTML: (html: string) => {
      if (editorRef.current) {
        editorRef.current.innerHTML = html || ""
      }
    },
    clear: () => {
      if (editorRef.current) editorRef.current.innerHTML = ""
    },
  }))

  useEffect(() => {
    if (editorRef.current && initialHTML) {
      editorRef.current.innerHTML = initialHTML
    }
  }, [initialHTML])

  function exec(command: string, value?: string) {
    document.execCommand(command, false, value)
    onChange?.(editorRef.current?.innerHTML || "")
  }

  function insertLink() {
    const url = window.prompt("Enter URL (include https://)")
    if (url) exec("createLink", url)
  }

  function insertImage() {
    const url = window.prompt("Enter image URL")
    if (url) exec("insertImage", url)
  }

  function setBlock(tag: "P" | "H1" | "H2" | "H3") {
    document.execCommand("formatBlock", false, tag)
    onChange?.(editorRef.current?.innerHTML || "")
  }

  function insertSpacer() {
    const node = document.createElement("div")
    node.style.height = "24px"
    node.style.width = "100%"
    node.setAttribute("data-spacer", "true")
    editorRef.current?.appendChild(node)
    onChange?.(editorRef.current?.innerHTML || "")
  }

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 items-center border rounded-md bg-card p-2">
        <button className="px-2 py-1 border rounded" onClick={() => exec("undo")}>
          Undo
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("redo")}>
          Redo
        </button>
        <span className="mx-1 h-6 w-px bg-border" />
        <button className="px-2 py-1 border rounded" onClick={() => setBlock("P")}>
          P
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => setBlock("H1")}>
          H1
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => setBlock("H2")}>
          H2
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => setBlock("H3")}>
          H3
        </button>
        <span className="mx-1 h-6 w-px bg-border" />
        <button className="px-2 py-1 border rounded" onClick={() => exec("bold")}>
          B
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("italic")}>
          I
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("underline")}>
          U
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("strikeThrough")}>
          S
        </button>
        <span className="mx-1 h-6 w-px bg-border" />
        <button className="px-2 py-1 border rounded" onClick={() => exec("insertUnorderedList")}>
          • List
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("insertOrderedList")}>
          1. List
        </button>
        <span className="mx-1 h-6 w-px bg-border" />
        <button className="px-2 py-1 border rounded" onClick={() => exec("justifyLeft")}>
          Left
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("justifyCenter")}>
          Center
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("justifyRight")}>
          Right
        </button>
        <span className="mx-1 h-6 w-px bg-border" />
        <label className="px-2 py-1 border rounded flex items-center gap-2">
          <span className="text-xs">Color</span>
          <input
            type="color"
            value={currentColor}
            onChange={(e) => {
              setCurrentColor(e.target.value)
              exec("foreColor", e.target.value)
            }}
          />
        </label>
        <label className="px-2 py-1 border rounded flex items-center gap-2">
          <span className="text-xs">Bg</span>
          <input
            type="color"
            value={currentBg}
            onChange={(e) => {
              setCurrentBg(e.target.value)
              exec("hiliteColor", e.target.value)
            }}
          />
        </label>
        <label className="px-2 py-1 border rounded flex items-center gap-2">
          <span className="text-xs">Size</span>
          <select
            className="bg-background"
            value={fontSize}
            onChange={(e) => {
              const v = e.target.value
              setFontSize(v)
              const cmdSize = FONT_SIZE_MAP[v] || "3"
              exec("fontSize", cmdSize)
            }}
          >
            <option value="10">10px</option>
            <option value="13">13px</option>
            <option value="16">16px</option>
            <option value="18">18px</option>
            <option value="24">24px</option>
            <option value="32">32px</option>
            <option value="48">48px</option>
          </select>
        </label>
        <span className="mx-1 h-6 w-px bg-border" />
        <button className="px-2 py-1 border rounded" onClick={insertLink}>
          Link
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("unlink")}>
          Unlink
        </button>
        <button className="px-2 py-1 border rounded" onClick={insertImage}>
          Image
        </button>
        <span className="mx-1 h-6 w-px bg-border" />
        <button className="px-2 py-1 border rounded" onClick={insertSpacer}>
          Add Spacer
        </button>
        <button className="px-2 py-1 border rounded" onClick={() => exec("removeFormat")}>
          Clear
        </button>
      </div>

      <div
        ref={editorRef}
        className="mt-3 min-h-[240px] w-full rounded-md border bg-card p-4 leading-relaxed"
        contentEditable
        suppressContentEditableWarning
        onInput={() => onChange?.(editorRef.current?.innerHTML || "")}
        aria-label="Rich text editor"
        style={{ outline: "none" }}
      />
    </div>
  )
})
