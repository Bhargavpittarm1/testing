import { useState, useEffect } from "react";
import { createOfficer, updateOfficer, getOfficer } from "../api";

export default function OfficerForm({ editId, onSaved }) {
  const emptyForm = {
    name: "",
    rank: "",
    badge_no: "",
    station: "",
    phone: "",
    email: "",
    joined_date: "",
    active: true,
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editId) {
      getOfficer(editId).then((data) => setForm(data));
    } else {
      setForm(emptyForm);
    }
  }, [editId]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editId) await updateOfficer(editId, form);
    else await createOfficer(form);
    onSaved();
  }

  return (
    <>
      <h2>{editId ? "Edit Officer" : "Add New Officer"}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Officer Name" value={form.name} onChange={handleChange} required />
        <input name="rank" placeholder="Rank" value={form.rank} onChange={handleChange} />
        <input name="badge_no" placeholder="Badge Number" value={form.badge_no} onChange={handleChange} required />
        <input name="station" placeholder="Police Station" value={form.station} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="date" name="joined_date" value={form.joined_date || ""} onChange={handleChange} />

        <label>
          <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
          Active Officer
        </label>

        <button type="submit">{editId ? "Update Officer" : "Add Officer"}</button>
      </form>
    </>
  );
}
