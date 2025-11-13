import React, { useEffect, useState } from "react";
import API from "../api";
import CommentForm from "./CommentForm";

function CommentItem({ comment, onDelete, onEdit }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, marginBottom: 8 }}>
      <strong>{comment.author}</strong>
      <p>{comment.content}</p>
      <small>{comment.created_at ? new Date(comment.created_at).toLocaleString() : ""}</small>
      <div style={{ marginTop: 8 }}>
        <button onClick={() => onEdit(comment)}>Edit</button>
        <button onClick={() => onDelete(comment.id)} style={{ marginLeft: 8 }}>Delete</button>
      </div>
    </div>
  );
}

export default function CommentList() {
  const [comments, setComments] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    try {
      const res = await API.get("/comments");
      setComments(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load comments");
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (data) => {
    try {
      await API.post("/comments", data);
      load();
    } catch (err) {
      console.error(err); alert("Create failed");
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      await API.put(`/comments/${id}`, data);
      setEditing(null);
      load();
    } catch (err) {
      console.error(err); alert("Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this comment?")) return;
    try {
      await API.delete(`/comments/${id}`);
      load();
    } catch (err) {
      console.error(err); alert("Delete failed");
    }
  };

  return (
    <div>
      <CommentForm onSubmit={handleCreate} />
      <hr />
      <h2>All Comments</h2>
      {comments.length === 0 && <p>No comments yet.</p>}
      {comments.map(c => (
        <CommentItem
          key={c.id}
          comment={c}
          onDelete={handleDelete}
          onEdit={(c) => setEditing(c)}
        />
      ))}

      {editing && (
        <div style={{ marginTop: 20 }}>
          <h3>Edit Comment</h3>
          <CommentForm initial={editing} onSubmit={(data) => handleUpdate(editing.id, data)} onCancel={() => setEditing(null)} />
        </div>
      )}
    </div>
  );
}
