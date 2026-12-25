import { useEditorState } from "@tiptap/react";

// Block types: paragraph, heading, code block (+ bold/italic aur undo/redo)
export default function Toolbar({ editor }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      paragraph: e.isActive("paragraph"),
      h1: e.isActive("heading", { level: 1 }),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      code: e.isActive("codeBlock"),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const run = () => editor.chain().focus();
  const items = [
    { label: "Paragraph", active: state.paragraph, onClick: () => run().setParagraph().run() },
    { label: "H1", active: state.h1, onClick: () => run().toggleHeading({ level: 1 }).run() },
    { label: "H2", active: state.h2, onClick: () => run().toggleHeading({ level: 2 }).run() },
    { label: "H3", active: state.h3, onClick: () => run().toggleHeading({ level: 3 }).run() },
    { label: "Code block", active: state.code, onClick: () => run().toggleCodeBlock().run() },
    { label: "B", active: state.bold, onClick: () => run().toggleBold().run(), className: "font-bold" },
    { label: "I", active: state.italic, onClick: () => run().toggleItalic().run(), className: "italic" },
    { label: "Undo", disabled: !state.canUndo, onClick: () => run().undo().run() },
    { label: "Redo", disabled: !state.canRedo, onClick: () => run().redo().run() },
  ];

  return (
    <div className="sticky top-0 z-10 flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
      {items.map(({ label, active, disabled, onClick, className = "" }) => (
        <button
          key={label}
          type="button"
          disabled={disabled}
          onMouseDown={(e) => e.preventDefault()} // editor ka focus/selection na jaye
          onClick={onClick}
          className={`rounded px-3 py-1 text-sm disabled:opacity-40 ${className} ${active ? "bg-indigo-600 text-white" : "hover:bg-slate-100"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
