import api from "./axios";

// Lista todos os posts do usuário autenticado
export async function getPosts() {
  const response = await api.get("/posts/");
  return response.data;
}

// Busca um post específico
export async function getPost(postId) {
  const response = await api.get(`/posts/${postId}`);
  return response.data;
}

// Cria um novo post (envia image_prompt e text_prompt)
export async function createPost({ image_prompt, text_prompt }) {
  const response = await api.post("/posts/", { image_prompt, text_prompt });
  return response.data;
}

// Atualiza um post (texto, data de agendamento e status)
export async function updatePost(postId, { text, scheduled_at, status }) {
  const response = await api.patch(`/posts/${postId}`, {
    text,
    scheduled_at,
    status,
  });
  return response.data;
}

// Deleta um post
export async function deletePost(postId) {
  const response = await api.delete(`/posts/${postId}`);
  return response.data;
}
