export const API_URL = import.meta.env.VITE_API_URL || `http://${window.location.hostname}:8080`;

export function createApi(token) {
  return {
    get: (path) => request(path, "GET", null, token),
    post: (path, body) => request(path, "POST", body, token),
    put: (path, body) => request(path, "PUT", body, token)
  };
}

export async function request(path, method, body, token) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
}
