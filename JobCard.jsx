function JobCard({ job, onApply, onSave }) {
  return (
    <div className="card shadow h-100">

      <div className="card-body">

        <h5>{job.title}</h5>

        <p>
          <strong>Company:</strong> {job.company}
        </p>

        <p>
          <strong>Location:</strong> {job.location}
        </p>

        <p>
          <strong>Salary:</strong> {job.salary}
        </p>

        <button
          className="btn btn-primary me-2"
          onClick={() => onApply(job)}
        >
          Apply
        </button>

        <button
          className="btn btn-outline-success"
          onClick={() => onSave(job)}
        >
          Save
        </button>

      </div>

    </div>
  );
}

export default JobCard;