import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const projects = JSON.parse(localStorage.getItem('projects')) || [];

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2>🧑‍🏫 Admin Dashboard</h2>
      {projects.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        projects.map(p => (
          <div className="project-card" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <Link to={`/admin/review/${p.id}`} className="btn small">Review Project</Link>
          </div>
        ))
      )}
    </motion.div>
  );
}

