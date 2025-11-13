import React from "react";
import CommentList from "./components/CommentList";

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>Comments App</h1>
      <CommentList />
    </div>
  );
}
