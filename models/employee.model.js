const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const employeeSchema = new Schema({
  name: { type: String, required: true },
  tasks: [{ title: String, duration: Number, completed: { type: Boolean, default: false } }]
});

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;
