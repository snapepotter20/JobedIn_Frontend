export function getStoredAuth() {
  return {
    token: localStorage.getItem("token"),
    user: JSON.parse(localStorage.getItem("user") || "null")
  };
}

export function storeAuth(auth) {
  localStorage.setItem("token", auth.token);
  localStorage.setItem("user", JSON.stringify(auth.user));
}

export function clearAuth() {
  localStorage.clear();
}
