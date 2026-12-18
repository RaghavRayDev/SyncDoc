import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { docsApi } from "../services/api.js";

export default function Editor() {
  const { id } = useParams();
  const [doc, setDoc] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    docsApi.get(id).then((d) => setDoc(d.document)).catch((e) => setError(e.message));
  }, [id]);

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link to="/" className="text-sm text-indigo-600">&larr; Back to documents</Link>
      {error && <p role="alert" className="mt-6 text-red-600">{error}</p>}
      {doc && (
        <>
          <h1 className="mt-4 text-3xl font-bold">{doc.title}</h1>
          <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            Block editor (Tiptap) agle step me yahan aayega.
          </p>
        </>
      )}
    </main>
  );
}
