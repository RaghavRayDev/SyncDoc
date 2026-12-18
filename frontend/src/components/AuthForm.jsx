import { useState } from "react";
import { Link } from "react-router-dom";

export default function AuthForm({ title, fields, onSubmit, footer }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onSubmit(Object.fromEntries(new FormData(e.target)));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        {fields.map(({ label, ...input }) => (
          <label key={input.name} className="block text-sm text-slate-700">
            {label}
            <input required {...input} className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:border-indigo-500 focus:outline-none" />
          </label>
        ))}
        <button disabled={busy} className="w-full rounded-lg bg-indigo-600 p-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60">
          {busy ? "Please wait..." : title}
        </button>
        <p className="text-center text-sm text-slate-600">
          {footer.text} <Link to={footer.to} className="text-indigo-600">{footer.link}</Link>
        </p>
      </form>
    </main>
  );
}
