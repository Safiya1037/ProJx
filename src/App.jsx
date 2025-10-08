

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import StudentDashboard from './pages/student/StudentDashboard';
import ProjectDetails from './pages/student/ProjectDetails';
import AdminDashboard from './pages/admin/AdminDashboard';
import ReviewProject from './pages/admin/ReviewProject';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/project/:id" element={<ProjectDetails />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/review/:id" element={<ReviewProject />} />
      </Routes>
    </div>
  );
}




export default App;