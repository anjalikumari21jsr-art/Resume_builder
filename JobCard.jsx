import { useState } from "react";

function JobCard({ job }) {

  const [saved, setSaved] = useState(false);

  const handleApply = () => {
    alert(`Application started for ${job.title}`);
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  return (
    <div className="job-card">

      {/* Header */}
      <div className="job-card-header">

        <div>
          <h4 className="job-title">
            {job.title}
          </h4>

          <p className="job-company">
            {job.company}
          </p>
        </div>

        <button
          className={`save-job-btn ${saved ? "saved" : ""}`}
          onClick={handleSave}
          title="Save Job"
        >
          {saved ? "♥" : "♡"}
        </button>

      </div>


      {/* Job Information */}
      <div className="job-info">

        <span>
          📍 {job.location}
        </span>

        <span>
          💼 {job.type}
        </span>

        <span>
          💰 {job.salary}
        </span>

      </div>


      {/* Description */}
      <p className="job-description">
        {job.description}
      </p>


      {/* Skills */}
      <div className="job-skills">

        {job.skills.map((skill, index) => (

          <span
            key={index}
            className="skill-badge"
          >
            {skill}
          </span>

        ))}

      </div>


      {/* Footer */}
      <div className="job-card-footer">

        <button
          className="apply-job-btn"
          onClick={handleApply}
        >
          Apply Now
        </button>

        <button
          className="details-job-btn"
          onClick={() =>
            alert(`Viewing details for ${job.title}`)
          }
        >
          View Details
        </button>

      </div>

    </div>
  );
}

export default JobCard;