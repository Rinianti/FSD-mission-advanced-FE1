import { useEffect, useState } from "react";
import { getPosts, addPost, updatePost, deletePost } from "../services/postService";

function Api() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load posts on mount
  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch((err) => console.error("Failed to fetch posts:", err));
  }, []);

  // Add or Update
  const handleSubmit = async () => {
    if (!title.trim() || !body.trim()) return;

    setLoading(true);
    try {
      if (editId) {
        // update existing
        const updatedPost = await updatePost(editId, { title, body });
        setPosts(posts.map((p) => (p.id === editId ? updatedPost : p)));
        setEditId(null);
      } else {
        // add new
        const newPost = await addPost({ title, body });
        setPosts([...posts, newPost]);
      }

      setTitle("");
      setBody("");
    } catch (err) {
      console.error("Failed to save post:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setBody(post.body);
    setEditId(post.id);
  };

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Failed to delete post:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Posts List</h1>

      {/* Form */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Content..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Saving..." : editId ? "Update Post" : "Add Post"}
        </button>
      </div>

      {/* List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.map((p) => (
          <li
            key={p.id}
            style={{
              marginBottom: "12px",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "6px",
            }}
          >
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <button onClick={() => handleEdit(p)}>✏️ Edit</button>
            <button
              onClick={() => handleDelete(p.id)}
              style={{ marginLeft: "8px" }}
            >
              🗑️ Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Api;
