// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { docsApi } from "../services/api.js";

// export default function Editor() {
//   const { id } = useParams();
//   const [doc, setDoc] = useState(null);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     docsApi.get(id).then((d) => setDoc(d.document)).catch((e) => setError(e.message));
//   }, [id]);

//   return (
//     <main className="mx-auto max-w-3xl p-6">
//       <Link to="/" className="text-sm text-indigo-600">&larr; Back to documents</Link>
//       {error && <p role="alert" className="mt-6 text-red-600">{error}</p>}
//       {doc && (
//         <>
//           <h1 className="mt-4 text-3xl font-bold">{doc.title}</h1>
//           <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
//             Block editor (Tiptap) agle step me yahan aayega.
//           </p>
//         </>
//       )}
//     </main>
//   );
// }




import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import UniqueID from "@tiptap/extension-unique-id";
import Toolbar from "../components/Toolbar.jsx";
import { docsApi } from "../services/api.js";

const BLOCK_TYPES = ["paragraph", "heading", "codeBlock"];

export default function Editor() {
  const { id } = useParams();
  const [doc, setDoc] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setDoc(null);
    docsApi.get(id).then((d) => setDoc(d.document)).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p role="alert" className="p-8 text-red-600">{error}</p>;
  if (!doc) return <p className="p-8 text-slate-500">Loading...</p>;
  // key: document badalne par editor naya bane
  return <EditorScreen key={doc.id} doc={doc} />;
}

function EditorScreen({ doc }) {
  const [title, setTitle] = useState(doc.title);
  const [status, setStatus] = useState("Saved"); // Saved | Saving... | Save failed
  const timer = useRef(null);
  const latest = useRef(null); // abhi tak save na hua content

  async function flush() {
    clearTimeout(timer.current);
    if (!latest.current) return;
    const content = latest.current;
    latest.current = null;
    setStatus("Saving...");
    try {
      await docsApi.save(doc.id, content);
      setStatus(latest.current ? "Saving..." : "Saved");
    } catch {
      latest.current = latest.current || content;
      setStatus("Save failed");
    }
  }

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      // har block ko blockId milta hai (AST ke liye + baad me editing indicators ke liye)
      UniqueID.configure({ types: BLOCK_TYPES, attributeName: "blockId" }),
    ],
    content: doc.content,
    onUpdate: ({ editor }) => {
      latest.current = editor.getJSON();
      setStatus("Saving...");
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, 800);
    },
  });

  // page chhodte waqt pending content save kar do
  useEffect(() => () => void flush(), []); // eslint-disable-line react-hooks/exhaustive-deps

  async function saveTitle() {
    const clean = title.trim() || "Untitled document";
    setTitle(clean);
    if (clean !== doc.title) {
      doc.title = clean;
      await docsApi.rename(doc.id, clean).catch(() => setStatus("Save failed"));
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="flex items-center justify-between text-sm">
        <Link to="/" className="text-indigo-600">&larr; Back to documents</Link>
        <span className={status === "Save failed" ? "text-red-600" : "text-slate-500"}>{status}</span>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={saveTitle}
        onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
        aria-label="Document title"
        className="mt-4 w-full border-b border-transparent bg-transparent text-3xl font-bold focus:border-indigo-400 focus:outline-none"
      />

      <div className="mt-4">{editor && <Toolbar editor={editor} />}</div>
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6">
        <EditorContent editor={editor} />
      </div>
    </main>
  );
}
