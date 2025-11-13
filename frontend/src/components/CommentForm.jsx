import React, { useState, useEffect } from "react";

export default function CommentForm({ initial = null, onSubmit, onCancel }) {
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (initial) {
      setAuthor(initial.author || "");
      setContent(initial.content || "");
    } else {
      setAuthor("");
      setContent("");
    }
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    if (!author || !content) return alert("Fill both fields");
    onSubmit({ author, content });
    if (!initial) { setAuthor(""); setContent(""); }
  };

  return (
    <form onSubmit={submit}>
      <div>
        <label>Author</label><br />
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />
      </div>
      <div>
        <label>Content</label><br />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      <div style={{ marginTop: 8 }}>
        <button type="submit">{initial ? "Update" : "Add Comment"}</button>
        {initial && <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>Cancel</button>}
      </div>
    </form>
  );
}
