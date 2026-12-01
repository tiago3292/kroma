import api from "./axios";

export async function getCurrentUser() {
  const response = await api.get("/users/me");
  return response.data;
}

export async function updateUser({ username, email }) {
  const response = await api.patch("/users/me", { username, email });
  return response.data;
}

export async function deleteUser() {
  const response = await api.delete("/users/me");
  return response.data;
}
