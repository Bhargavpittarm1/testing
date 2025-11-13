import React, { useEffect, useState } from "react";
import { fetchStudents, createStudent, updateStudent, deleteStudent } from "./api";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import "./styles.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [resetSignal, setResetSignal] = useState(0);

  async function load() {
    const data = await fetchStudents();
    setStudents(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(data) {
    await createStudent(data);
    setEditing(null);
    load();
    setResetSignal(prev => prev + 1); 
  }

  async function handleUpdate(id, data) {
    await updateStudent(id, data);
    setEditing(null);
    load();
    setResetSignal(prev => prev + 1); 
  }

  async function handleDelete(id) {
    await deleteStudent(id);
    load();
  }

  return (
    <div className="container">
      <h1>Student Management</h1>

      <StudentForm
        onSave={editing ? (data) => handleUpdate(editing.id, data) : handleCreate}
        initial={editing}
        resetSignal={resetSignal}   
      />

      <StudentList 
        students={students}
        onEdit={setEditing}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
