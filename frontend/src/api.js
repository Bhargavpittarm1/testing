const BASE = "http://localhost:8000";

export async function fetchStudents() {
  const res = await fetch(`${BASE}/students/`);
  return res.json();
}

export async function createStudent(data) {
  const res = await fetch(`${BASE}/students/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateStudent(id, data) {
  const res = await fetch(`${BASE}/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteStudent(id) {
  await fetch(`${BASE}/students/${id}`, { method: "DELETE" });
}
