# TaskTracker Pro

A full-stack employee task management system built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js).

## Features

- 👥 **Employee Management** (Create, Read, Update, Delete)
- 📋 **Task Assignment and Tracking**
- 📊 **Real-time Progress Monitoring**
- 🎨 **User-friendly Interface**

## Technology Stack

### Backend:
- Node.js
- Express.js
- MongoDB with Mongoose
- Cors
- Dotenv

### Frontend:
- React.js
- Axios for API calls
- CSS for styling

## Setup and Installation

### Install dependencies:
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
```

### Configure environment variables:
Create a `.env` file in the root directory and add:
```env
ATLAS_URI=your_mongodb_connection_string
PORT=5000
```

### Start the application:
```bash
# Start backend server (from root directory)
node server.js

# Start frontend (from frontend directory)
cd frontend
npm start
```

The backend server will run on port **5000** and the frontend will run on port **3000**.

## API Endpoints

- `GET /employees` – Fetch all employees  
- `POST /employees/add` – Add new employee  
- `POST /employees/update/:id` – Update employee  
- `DELETE /employees/:id` – Delete employee  

## Project Structure
```
├── server.js               # Main server file
├── routes/            
│   └── employees.js        # API routes
├── models/
│   └── employee.model.js   # Database schema
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.js          # Main React component
│   │   └── index.js        # React entry point
│   └── public/             # Static files
```

---

📌 *Built with ❤️ using the MERN stack*
