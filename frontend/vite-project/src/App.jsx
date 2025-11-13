import { useState } from "react";
import OfficerForm from "./components/OfficerForm";
import OfficerList from "./components/OfficerList";

export default function App() {
  const [editId, setEditId] = useState(null);

  return (
    <div className="container">
      <h1>Police Officer Management System</h1>

      <div className="card">
        <OfficerForm
          editId={editId}
          onSaved={() => {
            setEditId(null);
            window.location.reload();
          }}
        />
      </div>

      <OfficerList onEdit={(id) => setEditId(id)} />
    </div>
  );
}
