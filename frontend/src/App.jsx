import React from 'react'
import EmployeeList from './components/EmployeeList'
import './index.css' // optional, keeps styles loaded

export default function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Employee CRUD App</h1>
      </header>
      <main>
        <EmployeeList />
      </main>
    </div>
  )
}
