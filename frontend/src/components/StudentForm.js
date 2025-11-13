import React, { useState, useEffect } from "react";

const EMPTY_FORM = {
  first_name: "",
  last_name: "",
  email: "",
  age: "",
  course: ""
};

export default function StudentForm({ onSave, initial, resetSignal }) {
  const [form, setForm] = useState(EMPTY_FORM);

 
  useEffect(() => {
    if (initial) {
      setForm({
        ...initial,
        age: initial.age ?? ""
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initial]);

  // 🔥 Reset form when resetSignal changes
  useEffect(() => {
    setForm(EMPTY_FORM);
  }, [resetSignal]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      ...form,
      age: form.age ? Number(form.age) : null
    };

    onSave(payload);
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        name="first_name"
        placeholder="First Name"
        value={form.first_name}
        onChange={handleChange}
        required
      />

      <input
        name="last_name"
        placeholder="Last Name"
        value={form.last_name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="age"
        placeholder="Age"
        type="number"
        value={form.age}
        onChange={handleChange}
      />

      <input
        name="course"
        placeholder="Course"
        value={form.course}
        onChange={handleChange}
      />

      <button type="submit">Save</button>
    </form>
  );
}
