import { useEffect, useState } from "react";
import {
  getProjects,
  deleteProject,
} from "../api/projectApi";
import ProjectForm from "./ProjectForm";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);

  const loadProjects = async () => {
    const res = await getProjects();
    setProjects(res.data);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    await deleteProject(id);
    loadProjects();
  };

  return (
    <div className="space-y-6">
      <ProjectForm
        editingProject={editingProject}
        onSuccess={() => {
          setEditingProject(null);
          loadProjects();
        }}
        onCancel={() => setEditingProject(null)}
      />

      <div className="bg-[#102542] p-6 rounded-xl">
        <h2 className="text-white text-lg mb-4">
          All Projects
        </h2>

        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p._id}
              className="flex justify-between items-center bg-[#0A1931] p-4 rounded"
            >
              <div>
                <p className="text-white font-medium">
                  {p.title}
                </p>
                <p className="text-sm text-gray-400">
                  {p.subtitle}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setEditingProject(p)}
                  className="text-yellow-400"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p._id)}
                  className="text-red-400"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
