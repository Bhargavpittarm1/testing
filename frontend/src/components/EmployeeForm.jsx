// src/components/EmployeeForm.jsx
import React, { useState, useEffect } from 'react'

export default function EmployeeForm({ initialData = null, onSubmit, submitLabel = 'Save' }) {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    position: '',
    salary: ''
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (initialData) {
      setForm({
        first_name: initialData.first_name ?? '',
        last_name: initialData.last_name ?? '',
        email: initialData.email ?? '',
        position: initialData.position ?? '',
        // convert null/undefined to empty string so input remains controlled
        salary: initialData.salary == null ? '' : String(initialData.salary),
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(s => ({ ...s, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (typeof onSubmit !== 'function') {
      console.error('EmployeeForm: onSubmit is not a function', onSubmit)
      return
    }

    const payload = {
      first_name: form.first_name,
      last_name: form.last_name,
      email: form.email,
      position: form.position || null,
      salary: form.salary === '' ? null : Number(form.salary)
    }

    try {
      setSubmitting(true)
      await onSubmit(payload) // parent should handle API call
    } catch (err) {
      console.error('Submit failed:', err)
      alert('Operation failed — check console for details')
    } finally {
      setSubmitting(false)
    }

    // clear form only when not editing
    if (!initialData) {
      setForm({ first_name: '', last_name: '', email: '', position: '', salary: '' })
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
      <input name="first_name" placeholder="First name" value={form.first_name} onChange={handleChange} required />
      <input name="last_name" placeholder="Last name" value={form.last_name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} type="email" required />
      <input name="position" placeholder="Position" value={form.position} onChange={handleChange} />
      <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} type="number" step="0.01" />
      <button type="submit" disabled={submitting}>{submitting ? 'Saving...' : submitLabel}</button>
    </form>
  )
}
