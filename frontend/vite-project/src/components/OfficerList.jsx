import { useEffect, useState } from "react";
import { getOfficers, deleteOfficer } from "../api";

export default function OfficerList({ onEdit }) {
  const [officers, setOfficers] = useState([]);

  async function loadOfficers() {
    const data = await getOfficers();
    setOfficers(data);
  }

  useEffect(() => {
    loadOfficers();
  }, []);

  async function handleDelete(id) {
    if (!confirm("Delete this officer?")) return;
    await deleteOfficer(id);
    loadOfficers();
  }

  return (
    <>
      <h2>All Officers</h2>

      {officers.length === 0 && <p>No officers found.</p>}

      {officers.map((o) => (
        <div className="officer-card" key={o.id}>
          <h3>{o.name} — {o.rank}</h3>
          <p><b>Badge:</b> {o.badge_no}</p>
          <p><b>Station:</b> {o.station}</p>
          <p><b>Phone:</b> {o.phone}</p>
          <p><b>Email:</b> {o.email}</p>
          <p><b>Joined:</b> {o.joined_date || "N/A"}</p>
          <p><b>Status:</b> {o.active ? "Active" : "Inactive"}</p>

          <div className="action-buttons">
            <button onClick={() => onEdit(o.id)}>Edit</button>
            <button className="delete-btn" onClick={() => handleDelete(o.id)}>Delete</button>
          </div>
        </div>
      ))}
    </>
  );
}
