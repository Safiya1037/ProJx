

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login() {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === 'student') navigate('/student/dashboard');
    else navigate('/admin/dashboard');
  };

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Login</h2>
      <p>Select your role:</p>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>
      <button onClick={handleLogin} className="btn">Login</button>
    </motion.div>
  );
}