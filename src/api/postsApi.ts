import type { Post } from "../types/post.types";

const API_URL = "https://posts-backend-sigma.vercel.app";

export const getPosts = async (): Promise<Post[]> => {
  const response = await fetch(`${API_URL}/posts`);
  if (!response.ok) {
    throw new Error("Error fetching posts");
  }
  return response.json();
};

export const createPost = async (
  post: Omit<Post, "id">
): Promise<Post> => {
  const response = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  if (!response.ok) {
    throw new Error("Error creating post");
  }

  return response.json();
};

export const deletePost = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Error deleting post");
  }
};