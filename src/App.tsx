import { useEffect, useState } from "react";
import { getPosts } from "./api/postsApi";
import type { Post } from "./types/post.types";
import CreatePost from "./components/CreatePost";
import { deletePost } from "./api/postsApi";
function App() {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchPosts = () => {
  getPosts()
    .then((data) => {
      console.log("POSTS FROM BACKEND:", data);
      setPosts(data);
    })
    .catch((error) => console.error(error));
};

  useEffect(() => {
    fetchPosts();
  }, []);

 return (
  <div className="container">
    <h1>Posts App</h1>

    <CreatePost onPostCreated={fetchPosts} />

    {posts.length === 0 ? (
      <p>No posts yet</p>
    ) : (
      posts.map((post) => (
        <div key={post.id} className="post-card">
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <img src={post.imageUrl} />

          <button
            className="delete-btn"
            onClick={async () => {
              await deletePost(post.id);
              fetchPosts();
            }}
          >
            Delete
          </button>
        </div>
      ))
    )}
  </div>
);
}
export default App;