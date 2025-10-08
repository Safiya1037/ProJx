
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ReviewProject() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState('');

  const projects = JSON.parse(localStorage.getItem('projects')) || [];
  const project = projects.find(p => p.id === Number(id));

  const handleSubmit = () => {
    const updated = projects.map(p =>
      p.id === Number(id) ? { ...p, feedback } : p
    );
    localStorage.setItem('projects', JSON.stringify(updated));
    alert('Feedback submitted successfully!');
    navigate('/admin/dashboard');
  };

  if (!project) return <p>Project not found.</p>;

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2>Review: {project.title}</h2>
      <p>{project.desc}</p>
      <textarea
        placeholder="Provide feedback..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
      <button className="btn" onClick={handleSubmit}>Submit Feedback</button>
    </motion.div>
  );
}