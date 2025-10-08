
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1>Welcome to the Student Project Tracker</h1>
      <p>Manage and showcase your academic projects easily.</p>
      <Link to="/login" className="btn">Get Started</Link>
    </motion.div>
  );
}