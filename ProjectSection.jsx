function ProjectSection({ resumeData, setResumeData }) {

  const handleChange = (index, e) => {
    const values = [...resumeData.projects];

    values[index][e.target.name] = e.target.value;

    setResumeData({
      ...resumeData,
      projects: values
    });
  };

  const addProject = () => {

    setResumeData({
      ...resumeData,
      projects: [
        ...resumeData.projects,
        {
          title: "",
          technology: "",
          description: "",
          github: "",
          live: ""
        }
      ]
    });

  };

  const removeProject = (index) => {

    const values = [...resumeData.projects];

    values.splice(index, 1);

    setResumeData({
      ...resumeData,
      projects: values
    });

  };

  return (

    <div className="card shadow-sm p-4 mb-4">

      <div className="d-flex justify-content-between align-items-center mb-3">

        <h4>🚀 Projects</h4>

        <button
          className="btn btn-success"
          type="button"
          onClick={addProject}
        >
          + Add Project
        </button>

      </div>

      {resumeData.projects.map((project, index) => (

        <div
          key={index}
          className="border rounded p-3 mb-3"
        >

          <input
            className="form-control mb-2"
            placeholder="Project Title"
            name="title"
            value={project.title}
            onChange={(e) => handleChange(index, e)}
          />

          <input
            className="form-control mb-2"
            placeholder="Technology Used"
            name="technology"
            value={project.technology}
            onChange={(e) => handleChange(index, e)}
          />

          <textarea
            className="form-control mb-2"
            rows="3"
            placeholder="Project Description"
            name="description"
            value={project.description}
            onChange={(e) => handleChange(index, e)}
          />

          <input
            className="form-control mb-2"
            placeholder="GitHub Repository"
            name="github"
            value={project.github}
            onChange={(e) => handleChange(index, e)}
          />

          <input
            className="form-control mb-3"
            placeholder="Live Demo URL"
            name="live"
            value={project.live}
            onChange={(e) => handleChange(index, e)}
          />

          <button
            className="btn btn-danger"
            type="button"
            onClick={() => removeProject(index)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );

}

export default ProjectSection;