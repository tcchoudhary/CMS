import { useState } from "react";
import { Project, TaskCategory } from "../data/projects.data";
import "../styles/project-modal.css";

type Props = {
  project?: Project;
  onSave: (project: Project) => void;
  onClose: () => void;
};

export default function ProjectModal({ project, onSave, onClose }: Props) {
  const [siteName, setSiteName] = useState(project?.siteName || "");
  const [sizeSqft, setSizeSqft] = useState(project?.sizeSqft || 0);
  const [amount, setAmount] = useState(project?.amount || 0);
  const [engineer, setEngineer] = useState(project?.engineer || "");
  const [supervisor, setSupervisor] = useState(project?.supervisor || "");
  const [categories, setCategories] = useState<TaskCategory[]>(
    project?.categories || []
  );

  const addCategory = () => {
    setCategories([
      ...categories,
      { id: Date.now(), name: "New Category", subTasks: [] },
    ]);
  };

  const saveProject = () => {
    onSave({
      id: project?.id || Date.now(),
      siteName,
      sizeSqft,
      amount,
      dimensions: "NA",
      startDate: new Date().toISOString().slice(0, 10),
      engineer,
      supervisor,
      status: "Active",
      categories,
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{project ? "Edit Project" : "Add Project"}</h3>

        <input placeholder="Site Name" value={siteName} onChange={e => setSiteName(e.target.value)} />
        <input placeholder="Size (sqft)" type="number" onChange={e => setSizeSqft(+e.target.value)} />
        <input placeholder="Amount" type="number" onChange={e => setAmount(+e.target.value)} />
        <input placeholder="Site Engineer" value={engineer} onChange={e => setEngineer(e.target.value)} />
        <input placeholder="Supervisor" value={supervisor} onChange={e => setSupervisor(e.target.value)} />

        <div className="category-box">
          <strong>Task Categories</strong>
          {categories.map(c => (
            <div key={c.id}>{c.name}</div>
          ))}
          <button onClick={addCategory}>+ Add Category</button>
        </div>

        <div className="actions">
          <button onClick={saveProject}>Save</button>
          <button className="cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
