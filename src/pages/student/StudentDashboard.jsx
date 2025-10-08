
  import React, { useState } from 'react';
  import { Link } from 'react-router-dom';
  import { motion } from 'framer-motion';

  export default function StudentDashboard() {
    const [projects, setProjects] = useState(() =>
      JSON.parse(localStorage.getItem('projects')) || []
    );

    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [image, setImage] = useState('');
    const [progress, setProgress] = useState('25%');

    const handleAdd = () => {
      if (!title || !desc) {
        alert('Please fill in all fields!');
        return;
      }
      const newProj = { id: Date.now(), title, desc, image, progress, feedback: '' };
      const updated = [...projects, newProj];
      setProjects(updated);
      localStorage.setItem('projects', JSON.stringify(updated));
      setTitle('');
      setDesc('');
      setImage('');
      alert('Project added successfully!');
    };

    return (
      <motion.div
        className="container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2>📁 Your Projects</h2>
        <input
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <select value={progress} onChange={(e) => setProgress(e.target.value)}>
          <option value="25%">25%</option>
          <option value="50%">50%</option>
          <option value="100%">100%</option>
        </select>
        <button className="btn" onClick={handleAdd}>Add Project</button>

        {projects.length === 0 ? (
          <p>No projects yet. Start by adding one!</p>
        ) : (
          projects.map(p => (
            <motion.div
              className="project-card"
              key={p.id}
              whileHover={{ scale: 1.02 }}
            >
              <img src={p.image || 'https://via.placeholder.com/400x200'} alt={p.title} width="100%" />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: p.progress }}></div>
              </div>
              {p.feedback && <p><b>Feedback:</b> {p.feedback}</p>}
                    <Link to={`/student/project/${p.id}`} className="btn small">View Details</Link>
            </motion.div>
          ))
        )}
      </motion.div>
    );
  }