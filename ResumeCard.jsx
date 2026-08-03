function ResumeCard({ resume, onDelete }) {
  return (
    <div className="card shadow">

      <div className="card-body">

        <h5>{resume.personal.fullName}</h5>

        <p>{resume.personal.email}</p>

        <button className="btn btn-primary me-2">
          View
        </button>

        <button
          className="btn btn-danger"
          onClick={onDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default ResumeCard;