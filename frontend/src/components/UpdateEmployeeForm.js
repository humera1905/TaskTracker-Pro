import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UpdateEmployeeForm({ employeeId, setEditing }) {
  const [name, setName] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/employees/${employeeId}`)
      .then(response => {
        setName(response.data.name);
        setTasks(response.data.tasks);
      })
      .catch((error) => {
        console.log(error);
      })
  }, [employeeId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedEmployee = { name, tasks };
    try {
      await axios.post(`http://localhost:5000/employees/update/${employeeId}`, updatedEmployee);
      setEditing(false);
    } catch (error) {
      console.error('Error updating employee!', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Name:</label>
      <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Update Employee</button>
    </form>
  );
}

export default UpdateEmployeeForm;
