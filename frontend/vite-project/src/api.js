console.log("LOADED API:", import.meta.url);

const API_URL = "http://127.0.0.1:8000/officers";

// GET all officers
export async function getOfficers() {
  const res = await fetch(API_URL);
  return res.json();
}

// GET single officer
export async function getOfficer(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

// CREATE officer
export async function createOfficer(officer) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(officer),
  });
  return res.json();
}

// UPDATE officer
export async function updateOfficer(id, officer) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(officer),
  });
  return res.json();
}

// DELETE officer
export async function deleteOfficer(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
}
