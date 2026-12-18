// Saari API calls sirf is file me. Endpoint names Person 1 se confirm karne hain.
const BASE_URL = import.meta.env.VITE_API_URL;
const KEY = "mockUser";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: "include", // cookie auth maan kar
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

const post = (path, body) => request(path, { method: "POST", body: JSON.stringify(body) });

// Dummy mode: password kahin save nahi hota
function mockLogin({ name, email }) {
  const user = { name: name || email.split("@")[0], email };
  localStorage.setItem(KEY, JSON.stringify(user));
  return { user };
}

export const authApi = BASE_URL
  ? {
      me: () => request("/api/auth/me"),
      login: (body) => post("/api/auth/login", body),
      signup: (body) => post("/api/auth/signup", body),
      logout: () => post("/api/auth/logout"),
    }
  : {
      me: async () => ({ user: JSON.parse(localStorage.getItem(KEY)) }),
      login: async (body) => mockLogin(body),
      signup: async (body) => mockLogin(body),
      logout: async () => localStorage.removeItem(KEY),
    };
