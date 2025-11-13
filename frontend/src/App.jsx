import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    user_id: "",
    title: "",
    message: ""
  });

  const [editId, setEditId] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // Fetch data
  const getNotifications = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/notifications");
      setNotifications(res.data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  useEffect(() => {
    getNotifications();
  }, []);

  // Create or Update Notification
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      user_id: Number(formData.user_id),
      title: formData.title,
      message: formData.message
    };

    try {
      if (editId === null) {
        // CREATE
        await axios.post("http://127.0.0.1:8000/notifications", payload);
        alert("Notification added!");
      } else {
        // UPDATE
        await axios.put(`http://127.0.0.1:8000/notifications/${editId}`, payload);
        alert("Notification updated!");
        setEditId(null);
      }

      setFormData({ user_id: "", title: "", message: "" });
      getNotifications();

    } catch (error) {
      console.error("Error saving notification:", error);
    }
  };

  // Delete
  const deleteNote = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/notifications/${id}`);
      getNotifications();
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  // Edit (fills form)
  const editNote = (note) => {
    setEditId(note.id);
    setFormData({
      user_id: note.user_id,
      title: note.title,
      message: note.message
    });
  };

  return (
    <div style={{ width: "50%", margin: "auto", padding: "20px" }}>
      <h2>{editId ? "Edit Notification" : "Create Notification"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="User ID"
          value={formData.user_id}
          onChange={(e) => setFormData({ ...formData, user_id: e.target.value })}
          required
        />
        <br /><br />

        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <br /><br />

        <textarea
          placeholder="Message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
        />
        <br /><br />

        <button type="submit">
          {editId ? "Update Notification" : "Send Notification"}
        </button>
      </form>

      <hr />

      <h2>All Notifications</h2>

      <ul>
        {notifications.map((note) => (
          <li key={note.id}>
            <b>{note.title}</b> — {note.message} (User {note.user_id})
            <br />
            <button onClick={() => editNote(note)}>Edit</button>
            <button onClick={() => deleteNote(note.id)} style={{ marginLeft: "10px" }}>
              Delete
            </button>
            <br /><br />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
