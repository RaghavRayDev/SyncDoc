// import { useAuth } from "../context/AuthContext.jsx";

// export default function Dashboard() {
//   const { user, logout } = useAuth();
//   return (
//     <main className="mx-auto max-w-3xl p-6">
//       <header className="flex items-center justify-between">
//         <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
//         <button onClick={logout} className="rounded-lg border border-slate-300 px-4 py-2">Logout</button>
//       </header>
//       <p className="mt-6 text-slate-500">Document list agle step me aayegi.</p>
//     </main>
//   );
// }





import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { docsApi } from "../services/api.js";

const formatDate = (iso) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [renamingId, setRenamingId] = useState(null);

  async function load() {
    try {
      setDocs((await docsApi.list()).documents);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function createDoc() {
    try {
      const { document } = await docsApi.create("Untitled document");
      navigate(`/doc/${document.id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function renameDoc(id, title) {
    setRenamingId(null);
    const clean = title.trim();
    if (!clean) return;
    try {
      await docsApi.rename(id, clean);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteDoc(doc) {
    if (!window.confirm(`"${doc.title}" delete kar dein?`)) return;
    try {
      await docsApi.remove(doc.id);
      setDocs((d) => d.filter((x) => x.id !== doc.id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <button onClick={logout} className="rounded-lg border border-slate-300 px-4 py-2">Logout</button>
      </header>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-700">Your documents</h2>
        <button onClick={createDoc} className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">+ New document</button>
      </div>

      {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
      {loading && <p className="mt-6 text-slate-500">Loading...</p>}
      {!loading && docs.length === 0 && (
        <p className="mt-10 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          Abhi koi document nahi hai. "New document" dabao.
        </p>
      )}

      <ul className="mt-4 space-y-2">
        {docs.map((doc) => (
          <li key={doc.id} className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="min-w-0 flex-1">
              {renamingId === doc.id ? (
                <input
                  autoFocus
                  defaultValue={doc.title}
                  onBlur={(e) => renameDoc(doc.id, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") e.target.blur();
                    if (e.key === "Escape") setRenamingId(null);
                  }}
                  className="w-full rounded border border-indigo-400 p-1 focus:outline-none"
                />
              ) : (
                <button onClick={() => navigate(`/doc/${doc.id}`)} className="block max-w-full truncate text-left font-medium text-slate-800 hover:text-indigo-600">
                  {doc.title}
                </button>
              )}
              <p className="text-xs text-slate-500">Updated {formatDate(doc.updatedAt)}</p>
            </div>
            <div className="flex gap-2 text-sm">
              <button onClick={() => setRenamingId(doc.id)} className="rounded border border-slate-300 px-3 py-1">Rename</button>
              <button onClick={() => deleteDoc(doc)} className="rounded border border-red-300 px-3 py-1 text-red-600">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
