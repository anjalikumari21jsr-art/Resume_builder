import { useEffect, useState } from "react";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const jobs =
      JSON.parse(localStorage.getItem("savedJobs")) || [];

    setSavedJobs(jobs);
  }, []);

  const removeJob = (index) => {
    const updated = [...savedJobs];

    updated.splice(index, 1);

    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updated)
    );

    setSavedJobs(updated);
  };

  return (
    <div className="container py-4">

      <h2 className="mb-4">❤️ Saved Jobs</h2>

      {savedJobs.length === 0 ? (
        <div className="alert alert-warning">
          No Saved Jobs
        </div>
      ) : (
        <div className="row">

          {savedJobs.map((job, index) => (

            <div className="col-md-6 col-lg-4 mb-4" key={index}>

              <div className="card shadow">

                <div className="card-body">

                  <h5>{job.title}</h5>

                  <p><strong>Company:</strong> {job.company}</p>

                  <p><strong>Location:</strong> {job.location}</p>

                  <button
                    className="btn btn-danger w-100"
                    onClick={() => removeJob(index)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default SavedJobs;