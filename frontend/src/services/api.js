// src/services/api.js

// BACKEND URL (your FastAPI backend runs on port 8000)
const API_BASE = "http://localhost:8000";

// Helper to mimic axios-like return format: { data: ... }
async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;

  const config = {
    method: options.method || "GET",
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {})
    },
    body: options.body ? JSON.stringify(options.body) : null
  };

  const res = await fetch(url, config);

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const error = new Error(`HTTP ${res.status}`);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return { data };
}

/* ------------ API FUNCTIONS ------------ */

export const getEmployees = () => request("/employees");

export const getEmployee = (id) => request(`/employees/${id}`);

export const createEmployee = (data) =>
  request("/employees", { method: "POST", body: data });

export const updateEmployee = (id, data) =>
  request(`/employees/${id}`, { method: "PUT", body: data });

export const deleteEmployee = (id) =>
  request(`/employees/${id}`, { method: "DELETE" });

export default {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
