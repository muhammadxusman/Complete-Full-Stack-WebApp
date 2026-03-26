const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}, token) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json();
  if (!response.ok || data.success === false) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

const api = {
  get: (path, token) => request(path, { method: "GET" }, token),
  post: (path, body, token) =>
    request(path, { method: "POST", body: JSON.stringify(body) }, token),
  put: (path, body, token) =>
    request(path, { method: "PUT", body: JSON.stringify(body) }, token),
  delete: (path, token) => request(path, { method: "DELETE" }, token),
};

export default api;
