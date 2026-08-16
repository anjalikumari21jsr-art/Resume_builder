import { useState } from "react";
import jobs from "../../data/jobs";
import JobCard from "../../components/JobCard/JobCard";

function Jobs() {

  const [searchTerm, setSearchTerm] = useState("");
  const [jobType, setJobType] = useState("All");
  const [location, setLocation] = useState("All");


  // Search + Filter
  const filteredJobs = jobs.filter((job) => {

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.location.toLowerCase().includes(search) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(search)
      );

    const matchesType =
      jobType === "All" ||
      job.type === jobType;

    const matchesLocation =
      location === "All" ||
      job.location === location;

    return (
      matchesSearch &&
      matchesType &&
      matchesLocation
    );

  });


  // Clear filters
  const clearFilters = () => {

    setSearchTerm("");
    setJobType("All");
    setLocation("All");

  };


  return (

    <div className="container-fluid">

      {/* PAGE HEADER */}

      <div className="mb-4">

        <h2 className="fw-bold">
          Job Listings
        </h2>

        <p className="text-muted">
          Find your next career opportunity
        </p>

      </div>


      {/* SEARCH + FILTER */}

      <div className="card shadow-sm border-0 mb-4">

        <div className="card-body">

          <div className="row g-3">


            {/* SEARCH */}

            <div className="col-12 col-md-5">

              <label className="form-label fw-semibold">
                Search Jobs
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="🔍 Job title, company or skill..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
              />

            </div>


            {/* JOB TYPE */}

            <div className="col-12 col-md-3">

              <label className="form-label fw-semibold">
                Job Type
              </label>

              <select
                className="form-select"
                value={jobType}
                onChange={(e) =>
                  setJobType(e.target.value)
                }
              >

                <option value="All">
                  All Types
                </option>

                <option value="Full Time">
                  Full Time
                </option>

                <option value="Internship">
                  Internship
                </option>

              </select>

            </div>


            {/* LOCATION */}

            <div className="col-12 col-md-3">

              <label className="form-label fw-semibold">
                Location
              </label>

              <select
                className="form-select"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
              >

                <option value="All">
                  All Locations
                </option>

                <option value="Bangalore">
                  Bangalore
                </option>

                <option value="Hyderabad">
                  Hyderabad
                </option>

                <option value="Pune">
                  Pune
                </option>

                <option value="Delhi">
                  Delhi
                </option>

                <option value="Chandigarh">
                  Chandigarh
                </option>

                <option value="Remote">
                  Remote
                </option>

              </select>

            </div>


            {/* CLEAR */}

            <div className="col-12 col-md-1 d-flex align-items-end">

              <button
                className="btn btn-outline-secondary w-100"
                onClick={clearFilters}
                title="Clear Filters"
              >
                ✕
              </button>

            </div>

          </div>

        </div>

      </div>


      {/* RESULT COUNT */}

      <div className="mb-3">

        <span className="text-muted">

          Showing{" "}
          <strong>
            {filteredJobs.length}
          </strong>{" "}
          job
          {filteredJobs.length !== 1 ? "s" : ""}

        </span>

      </div>


      {/* JOB CARDS */}

      <div className="row g-4">

        {filteredJobs.length > 0 ? (

          filteredJobs.map((job) => (

            <div
              className="col-12 col-md-6 col-xl-4"
              key={job.id}
            >

              <JobCard job={job} />

            </div>

          ))

        ) : (

          <div className="col-12">

            <div className="card border-0 shadow-sm">

              <div className="card-body text-center py-5">

                <div className="fs-1 mb-3">
                  🔍
                </div>

                <h4>
                  No Jobs Found
                </h4>

                <p className="text-muted">
                  Try changing your search or filters.
                </p>

                <button
                  className="btn btn-outline-secondary"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );
}

export default Jobs;