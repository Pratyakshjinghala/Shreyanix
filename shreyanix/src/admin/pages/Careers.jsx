import { useEffect, useState } from "react";
import {
  getAllJobs,
  createJob,
  updateJob,
  deleteJob,
} from "../api/career.api";

import JobForm from "../components/JobForm";
import JobTable from "../components/JobTable";

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadJobs = async () => {
    const res = await getAllJobs();
    setJobs(res.data);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleCreate = async (data) => {
    await createJob(data);
    setShowForm(false);     // ✅ close form
    loadJobs();
  };

  const handleUpdate = async (data) => {
    await updateJob(editing._id, data);
    setEditing(null);
    setShowForm(false);     // ✅ close form
    loadJobs();
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this job?")) {
      await deleteJob(id);
      loadJobs();
    }
  };

  const handleAddNew = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleEdit = (job) => {
    setEditing(job);
    setShowForm(true);
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-white">
          Careers / Jobs
        </h1>

        <button
          onClick={handleAddNew}
          className="px-5 py-2 rounded
            bg-gradient-to-r from-[#FF8F00] to-[#E53935]
            text-white text-sm font-medium"
        >
          + Add New Job
        </button>
      </div>

      {/* FORM (TOGGLE) */}
      {showForm && (
        <div className="animate-fadeIn">
          <JobForm
            editingJob={editing}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            onCancel={() => {
              setEditing(null);
              setShowForm(false);
            }}
          />
        </div>
      )}

      {/* JOB LIST */}
      <JobTable
        jobs={jobs}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Careers;
