import React, { useEffect, useState } from 'react'
import { getEmployees, createEmployee, deleteEmployee, updateEmployee } from '../services/api'
import EmployeeForm from './EmployeeForm'

export default function EmployeeList(){
  const [employees, setEmployees] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const [actionInProgress, setActionInProgress] = useState(false)

  const fetchEmployees = async () => {
    setLoading(true)
    try {
      const res = await getEmployees()
      console.log('GET /employees ->', res)
      setEmployees(res.data || [])
    } catch (err) {
      console.error('Failed to load employees:', err)
      alert('Failed to load employees — check console for details')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleCreate = async (data) => {
    setActionInProgress(true)
    try {
      const res = await createEmployee(data)
      console.log('POST /employees ->', res)
      await fetchEmployees()
    } catch (err) {
      console.error('Create failed:', err)
      alert('Create failed — see console')
    } finally {
      setActionInProgress(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return
    setActionInProgress(true)
    try {
      const res = await deleteEmployee(id)
      console.log('DELETE /employees/:id ->', res)
      await fetchEmployees()
    } catch (err) {
      console.error('Delete failed:', err)
      alert('Delete failed — see console')
    } finally {
      setActionInProgress(false)
    }
  }

  const handleUpdate = async (id, data) => {
    setActionInProgress(true)
    try {
      const res = await updateEmployee(id, data)
      console.log('PUT /employees/:id ->', res)
      setEditing(null)
      await fetchEmployees()
    } catch (err) {
      console.error('Update failed:', err)
      alert('Update failed — see console')
    } finally {
      setActionInProgress(false)
    }
  }

  return (
    <div>
      <EmployeeForm onSubmit={handleCreate} submitLabel={actionInProgress ? 'Working...' : 'Add Employee'} />

      <hr />

      {loading ? <p>Loading employees...</p> : null}

      {employees.length === 0 && !loading ? (
        <p>No employees yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th><th>Position</th><th>Salary</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.first_name} {e.last_name}</td>
                <td>{e.email}</td>
                <td>{e.position}</td>
                <td>{e.salary}</td>
                <td className="actions">
                  <button onClick={() => setEditing(e)} disabled={actionInProgress}>Edit</button>
                  <button onClick={() => handleDelete(e.id)} disabled={actionInProgress}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editing && (
        <div style={{ marginTop: 20 }}>
          <h3>Edit Employee</h3>
          <EmployeeForm
            initialData={editing}
            onSubmit={(data) => handleUpdate(editing.id, data)}
            submitLabel={actionInProgress ? 'Working...' : 'Update Employee'}
          />
          <button onClick={() => setEditing(null)} disabled={actionInProgress}>Cancel</button>
        </div>
      )}
    </div>
  )
}
