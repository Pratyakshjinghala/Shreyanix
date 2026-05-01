const JobTable = ({ jobs, onEdit, onDelete }) => {
  return (
    <div className="bg-[#102542] rounded-xl overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-[#102542]">
          <tr>
            <th className="p-3 text-left">Title</th>
            <th>Location</th>
            <th>Type</th>
            <th>Status</th>
            <th className="text-right p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job) => (
            <tr key={job._id} className="border-t">
              <td className="p-3">{job.title}</td>
              <td>{job.location}</td>
              <td>{job.jobType}</td>
              <td>{job.status}</td>
              <td className="p-3 text-right space-x-3">
                <button
                  onClick={() => onEdit(job)}
                  className="text-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(job._id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {jobs.length === 0 && (
            <tr>
              <td colSpan="5" className="p-6 text-center">
                No jobs added yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default JobTable;
