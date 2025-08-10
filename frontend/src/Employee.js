import React from 'react';
import axios from 'axios';

class Employee extends React.Component {
  state = { employees: [] };

  componentDidMount() {
    this.fetchEmployees();
  }

  fetchEmployees = async () => {
    const response = await axios.get('http://localhost:5000/api/employees');
    this.setState({ employees: response.data });
  };

  render() {
    return (
      <div>
        <h1>Employees</h1>
        {this.state.employees.map(emp => (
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
}

export default Employee;
