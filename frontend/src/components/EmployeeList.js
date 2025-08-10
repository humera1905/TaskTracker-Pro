import React, { useEffect, useState } from 'react';
import axios from 'axios';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/employees/')
      .then(response => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  }, []);

  return (
    <div>
      {employees.map(emp => (
        <div key={emp._id}>
          {emp.name}
          <ul>
            {emp.tasks.map(task => (
              <li key={task._id}>{task.title} - {task.duration} mins</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;
