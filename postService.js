import api from "../api";

// GET all posts
export const getPosts = async () => {
  const res = await api.get("/posts");
  return res.data;
};

// POST new post
export const addPost = async (newPost) => {
  const res = await api.post("/posts", newPost);
  return res.data;
};

// PUT update
export const updatePost = async (id, updatedPost) => {
  const res = await api.put(`/posts/${id}`, updatedPost);
  return res.data;
};

// DELETE post
export const deletePost = async (id) => {
  const res = await api.delete(`/posts/${id}`);
  return res.data;
};
