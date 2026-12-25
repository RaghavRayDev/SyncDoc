// // // Saari API calls sirf is file me. Endpoint names Person 1 se confirm karne hain.
// // const BASE_URL = import.meta.env.VITE_API_URL;
// // const KEY = "mockUser";

// // async function request(path, options = {}) {
// //   const res = await fetch(`${BASE_URL}${path}`, {
// //     credentials: "include", // cookie auth maan kar
// //     headers: { "Content-Type": "application/json" },
// //     ...options,
// //   });
// //   const data = await res.json().catch(() => ({}));
// //   if (!res.ok) throw new Error(data.message || "Something went wrong");
// //   return data;
// // }

// // const post = (path, body) => request(path, { method: "POST", body: JSON.stringify(body) });

// // // Dummy mode: password kahin save nahi hota
// // function mockLogin({ name, email }) {
// //   const user = { name: name || email.split("@")[0], email };
// //   localStorage.setItem(KEY, JSON.stringify(user));
// //   return { user };
// // }

// // export const authApi = BASE_URL
// //   ? {
// //       me: () => request("/api/auth/me"),
// //       login: (body) => post("/api/auth/login", body),
// //       signup: (body) => post("/api/auth/signup", body),
// //       logout: () => post("/api/auth/logout"),
// //     }
// //   : {
// //       me: async () => ({ user: JSON.parse(localStorage.getItem(KEY)) }),
// //       login: async (body) => mockLogin(body),
// //       signup: async (body) => mockLogin(body),
// //       logout: async () => localStorage.removeItem(KEY),
// //     };




// // Saari API calls sirf is file me. Endpoint names Person 1 se confirm karne hain.
// const BASE_URL = import.meta.env.VITE_API_URL;
// const KEY = "mockUser";

// async function request(path, options = {}) {
//   const res = await fetch(`${BASE_URL}${path}`, {
//     credentials: "include", // cookie auth maan kar
//     headers: { "Content-Type": "application/json" },
//     ...options,
//   });
//   const data = await res.json().catch(() => ({}));
//   if (!res.ok) throw new Error(data.message || "Something went wrong");
//   return data;
// }

// const post = (path, body) => request(path, { method: "POST", body: JSON.stringify(body) });

// // Dummy mode: password kahin save nahi hota
// function mockLogin({ name, email }) {
//   const user = { name: name || email.split("@")[0], email };
//   localStorage.setItem(KEY, JSON.stringify(user));
//   return { user };
// }

// export const authApi = BASE_URL
//   ? {
//       me: () => request("/api/auth/me"),
//       login: (body) => post("/api/auth/login", body),
//       signup: (body) => post("/api/auth/signup", body),
//       logout: () => post("/api/auth/logout"),
//     }
//   : {
//       me: async () => ({ user: JSON.parse(localStorage.getItem(KEY)) }),
//       login: async (body) => mockLogin(body),
//       signup: async (body) => mockLogin(body),
//       logout: async () => localStorage.removeItem(KEY),
//     };

// // ---------- Documents ----------
// // Dummy mode me documents browser (localStorage) me save hote hain.
// const DOCS_KEY = "mockDocs";
// const readDocs = () => {
//   try {
//     return JSON.parse(localStorage.getItem(DOCS_KEY)) || [];
//   } catch {
//     return [];
//   }
// };
// const writeDocs = (docs) => localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
// const emptyContent = () => ({ type: "doc", content: [{ type: "paragraph", attrs: { blockId: crypto.randomUUID() } }] });

// export const docsApi = BASE_URL
//   ? {
//       list: () => request("/api/documents"),
//       create: (title) => post("/api/documents", { title }),
//       get: (id) => request(`/api/documents/${id}`),
//       rename: (id, title) => request(`/api/documents/${id}`, { method: "PATCH", body: JSON.stringify({ title }) }),
//       remove: (id) => request(`/api/documents/${id}`, { method: "DELETE" }),
//     }
//   : {
//       list: async () => ({ documents: readDocs().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) }),
//       create: async (title) => {
//         const now = new Date().toISOString();
//         const document = { id: crypto.randomUUID(), title: title || "Untitled document", content: emptyContent(), createdAt: now, updatedAt: now };
//         writeDocs([...readDocs(), document]);
//         return { document };
//       },
//       get: async (id) => {
//         const document = readDocs().find((d) => d.id === id);
//         if (!document) throw new Error("Document nahi mila");
//         return { document };
//       },
//       rename: async (id, title) => {
//         const docs = readDocs().map((d) => (d.id === id ? { ...d, title, updatedAt: new Date().toISOString() } : d));
//         writeDocs(docs);
//         return { document: docs.find((d) => d.id === id) };
//       },
//       remove: async (id) => writeDocs(readDocs().filter((d) => d.id !== id)),
//     };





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

// ---------- Documents ----------
// Dummy mode me documents browser (localStorage) me save hote hain.
const DOCS_KEY = "mockDocs";
const readDocs = () => {
  try {
    return JSON.parse(localStorage.getItem(DOCS_KEY)) || [];
  } catch {
    return [];
  }
};
const writeDocs = (docs) => localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
const emptyContent = () => ({ type: "doc", content: [{ type: "paragraph", attrs: { blockId: crypto.randomUUID() } }] });

export const docsApi = BASE_URL
  ? {
      list: () => request("/api/documents"),
      create: (title) => post("/api/documents", { title }),
      get: (id) => request(`/api/documents/${id}`),
      rename: (id, title) => request(`/api/documents/${id}`, { method: "PATCH", body: JSON.stringify({ title }) }),
      remove: (id) => request(`/api/documents/${id}`, { method: "DELETE" }),
      save: (id, content) => request(`/api/documents/${id}/content`, { method: "PUT", body: JSON.stringify({ content }) }),
    }
  : {
      list: async () => ({ documents: readDocs().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) }),
      create: async (title) => {
        const now = new Date().toISOString();
        const document = { id: crypto.randomUUID(), title: title || "Untitled document", content: emptyContent(), createdAt: now, updatedAt: now };
        writeDocs([...readDocs(), document]);
        return { document };
      },
      get: async (id) => {
        const document = readDocs().find((d) => d.id === id);
        if (!document) throw new Error("Document nahi mila");
        return { document };
      },
      rename: async (id, title) => {
        const docs = readDocs().map((d) => (d.id === id ? { ...d, title, updatedAt: new Date().toISOString() } : d));
        writeDocs(docs);
        return { document: docs.find((d) => d.id === id) };
      },
      remove: async (id) => writeDocs(readDocs().filter((d) => d.id !== id)),
      save: async (id, content) => {
        writeDocs(readDocs().map((d) => (d.id === id ? { ...d, content, updatedAt: new Date().toISOString() } : d)));
      },
    };
