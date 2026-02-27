import { useState } from "react";
import { createPost } from "../api/postsApi";

interface Props {
  onPostCreated: () => void;
}

function CreatePost({ onPostCreated }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content || !imageUrl) {
      alert("All fields are required");
      return;
    }

    await createPost({ title, content, imageUrl });

    setTitle("");
    setContent("");
    setImageUrl("");

    onPostCreated();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Post</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <button type="submit">Create</button>
    </form>
  );
}

export default CreatePost;