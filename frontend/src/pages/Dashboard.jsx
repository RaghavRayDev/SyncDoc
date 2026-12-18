import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <button onClick={logout} className="rounded-lg border border-slate-300 px-4 py-2">Logout</button>
      </header>
      <p className="mt-6 text-slate-500">Document list agle step me aayegi.</p>
    </main>
  );
}
