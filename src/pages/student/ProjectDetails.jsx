
import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProjectDetails() {
  const { id } = useParams();
  const projects = JSON.parse(localStorage.getItem('projects')) || [];
  const project = projects.find(p => p.id === Number(id));

  if (!project) return <p>Project not found.</p>;

  const updateProgress = (status) => {
    const updated = projects.map(p =>
      p.id === Number(id) ? { ...p, progress: status } : p
    );
    localStorage.setItem('projects', JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2>{project.title}</h2>
      <img src={project.image || 'https://via.placeholder.com/400x200'} width="100%" />
      <p>{project.desc}</p>
      <div className="progress-bar">
        <div className="progress" style={{ width: project.progress }}></div>
      </div>
      <p><b>Status:</b> {project.progress}</p>
      <button className="btn" onClick={() => updateProgress('100%')}>Mark as Completed</button>
      {project.feedback && <p><b>Admin Feedback:</b> {project.feedback}</p>}
    </motion.div>
  );
}