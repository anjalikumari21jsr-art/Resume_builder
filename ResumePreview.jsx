function ResumePreview({ resumeData }) {
  return (
    <div
      className="card shadow p-4 bg-white"
      style={{
        minHeight: "100vh",
        maxWidth: "850px",
        margin: "auto"
      }}
    >
      {/* Header */}

      <div className="text-center">

        {resumeData.personal.image && (

          <img
            src={resumeData.personal.image}
            alt="Profile"
            width="140"
            height="140"
            className="rounded-circle border border-3 mb-3"
          />

        )}

        <h2>{resumeData.personal.fullName}</h2>

        <p className="text-muted">

          {resumeData.personal.email}

          <br />

          {resumeData.personal.phone}

          <br />

          {resumeData.personal.address}

        </p>

      </div>

      <hr />

      {/* Objective */}

      <h4 className="text-primary">
        Career Objective
      </h4>

      <p>{resumeData.personal.objective}</p>

      <hr />

      {/* Education */}

      <h4 className="text-primary">
        Education
      </h4>

      {resumeData.education.map((edu, index) => (

        <div key={index} className="mb-3">

          <strong>{edu.degree}</strong>

          <br />

          {edu.college}

          <br />

          {edu.year}

          <br />

          {edu.cgpa}

        </div>

      ))}

      <hr />

      {/* Experience */}

      <h4 className="text-primary">
        Experience
      </h4>

      {resumeData.experience.map((exp, index) => (

        <div key={index} className="mb-3">

          <strong>{exp.position}</strong>

          <br />

          {exp.company}

          <br />

          {exp.duration}

          <p>{exp.description}</p>

        </div>

      ))}

      <hr />

      {/* Projects */}

      <h4 className="text-primary">
        Projects
      </h4>

      {resumeData.projects.map((project, index) => (

        <div key={index} className="mb-3">

          <strong>{project.title}</strong>

          <br />

          <span className="text-secondary">

            {project.technology}

          </span>

          <p>{project.description}</p>

          {project.github && (

            <p>

              <strong>GitHub:</strong>

              {project.github}

            </p>

          )}

          {project.live && (

            <p>

              <strong>Live:</strong>

              {project.live}

            </p>

          )}

        </div>

      ))}

      <hr />

      {/* Skills */}

      <h4 className="text-primary">

        Skills

      </h4>

      <div>

        {resumeData.skills.map((skill, index) => (

          <span
            key={index}
            className="badge bg-primary me-2 mb-2 p-2"
          >
            {skill}
          </span>

        ))}

      </div>

      <hr />

      {/* Languages */}

      <h4 className="text-primary">

        Languages

      </h4>

      {resumeData.languages.map((item, index) => (

        <div key={index}>

          {item.language}

          -

          {item.level}

        </div>

      ))}

      <hr />

      {/* Social */}

      <h4 className="text-primary">

        Social Links

      </h4>

      <ul>

        {resumeData.social.linkedin && (
          <li>LinkedIn : {resumeData.social.linkedin}</li>
        )}

        {resumeData.social.github && (
          <li>GitHub : {resumeData.social.github}</li>
        )}

        {resumeData.social.portfolio && (
          <li>Portfolio : {resumeData.social.portfolio}</li>
        )}

        {resumeData.social.leetcode && (
          <li>LeetCode : {resumeData.social.leetcode}</li>
        )}

        {resumeData.social.hackerrank && (
          <li>HackerRank : {resumeData.social.hackerrank}</li>
        )}

      </ul>

    </div>
  );
}

export default ResumePreview;