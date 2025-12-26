import { useState } from "react";
import "../styles/dashboard.css";

export default function ConstructionDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // New Form States
  const [formData, setFormData] = useState({ 
    name: "", 
    location: "", 
    dimension: "", 
    startDate: "", 
    endDate: "", 
    budget: 0, 
    progress: 0 
  });

  const handleSave = () => {
    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? { ...p, ...formData } : p));
    } else {
      const newProj = { id: Date.now(), ...formData, tasks: [] };
      setProjects([...projects, newProj]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="cms-wrapper">
      <div className="container">
        <header className="main-header">
          <h1>Site Directory</h1>
          <button className="btn-add-main" onClick={() => setIsModalOpen(true)}>+ Add New Site</button>
        </header>

        <div className="table-card">
          <table className="cms-table">
            <thead>
              <tr>
                <th>Site Details</th>
                <th>Dimensions</th>
                <th>Timeline</th>
                <th>Project Budget</th>
                <th>Progress</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(p => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.name}</strong>
                    <div className="sub-text">{p.location}</div>
                  </td>
                  <td><span className="dim-badge">{p.dimension}</span></td>
                  <td>
                    <div className="date-info">
                      <span>{p.startDate}</span>
                      <small>→</small>
                      <span>{p.endDate}</span>
                    </div>
                  </td>
                  <td><strong className="amount-text">₹{p.budget.toLocaleString()}</strong></td>
                  <td>
                    <div className="prog-container">
                      <div className="prog-bar-bg"><div className="prog-bar-fill" style={{width: `${p.progress}%`}}></div></div>
                      <span className="prog-text">{p.progress}%</span>
                    </div>
                  </td>
                  <td className="text-right">
                     <button className="btn-action edit" onClick={() => {/* edit logic */}}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADVANCED MODAL */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content wide">
            <div className="modal-header">
              <h3>{editingProject ? "Edit Site Details" : "Register New Construction Site"}</h3>
              <p>Enter technical and financial details of the project.</p>
            </div>
            
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full">
                  <label>Project Name</label>
                  <input type="text" placeholder="Skyline Tower B" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label>Site Location</label>
                  <input type="text" placeholder="Jaipur, Rajasthan" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
                </div>

                <div className="form-group">
                  <label>Dimensions (Area)</label>
                  <input type="text" placeholder="e.g. 2400 sq.ft / 40x60" value={formData.dimension} onChange={e => setFormData({...formData, dimension: e.target.value})} />
                </div>

                <div className="form-group">
                  <label>Start Date</label>
                  <input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                </div>

                <div className="form-group">
                  <label>Expected Completion</label>
                  <input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
                </div>

                <div className="form-group">
                  <label>Total Budget (Amount)</label>
                  <div className="input-with-icon">
                    <span>₹</span>
                    <input type="number" placeholder="50,00,000" value={formData.budget} onChange={e => setFormData({...formData, budget: Number(e.target.value)})} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Initial Progress (%)</label>
                  <input type="number" max="100" value={formData.progress} onChange={e => setFormData({...formData, progress: Number(e.target.value)})} />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setIsModalOpen(false)}>Discard</button>
              <button className="btn-primary" onClick={handleSave}>Save Project</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}