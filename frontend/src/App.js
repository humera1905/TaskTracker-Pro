import React, { useState } from 'react';
import './App.css';
import EmployeeList from './components/EmployeeList';
import AddEmployeeForm from './components/AddEmployeeForm';
import UpdateEmployeeForm from './components/UpdateEmployeeForm';

function App() {
  const [editing, setEditing] = useState(false);
  const [currentEmployeeId, setCurrentEmployeeId] = useState(null);

  return (
    <div className="App">
      <h1>Employee Management System</h1>
      {editing ? (
        <UpdateEmployeeForm employeeId={currentEmployeeId} setEditing={setEditing} />
      ) : (
        <>
          <AddEmployeeForm />
          <EmployeeList setEditing={setEditing} setCurrentEmployeeId={setCurrentEmployeeId} />
        </>
      )}
    </div>
  );
}

export default App;
