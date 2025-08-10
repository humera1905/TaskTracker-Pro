import React, { useState } from 'react';
import axios from 'axios';

function AddEmployeeForm() {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newEmployee = { name };

    try {
      await axios.post('http://localhost:5000/employees/add', newEmployee);
      setName("");
    } catch (error) {
      console.error('Error adding employee!', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Name:</label>
      <input
        type="text"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add Employee</button>
    </form>
  );
}

export default AddEmployeeForm;
