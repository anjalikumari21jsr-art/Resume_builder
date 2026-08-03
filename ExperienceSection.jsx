function ExperienceSection({ resumeData, setResumeData }) {

  const handleChange = (index, e) => {

    const values = [...resumeData.experience];

    values[index][e.target.name] = e.target.value;

    setResumeData({
      ...resumeData,
      experience: values
    });

  };

  const addExperience = () => {

    setResumeData({
      ...resumeData,
      experience: [
        ...resumeData.experience,
        {
          company: "",
          position: "",
          duration: "",
          description: ""
        }
      ]
    });

  };

  const removeExperience = (index) => {

    const values = [...resumeData.experience];

    values.splice(index, 1);

    setResumeData({
      ...resumeData,
      experience: values
    });

  };

  return (

    <div className="card shadow-sm p-4 mb-4">

      <div className="d-flex justify-content-between align-items-center mb-3">

        <h4>💼 Experience</h4>

        <button
          className="btn btn-success"
          type="button"
          onClick={addExperience}
        >
          + Add
        </button>

      </div>

      {resumeData.experience.map((exp, index) => (

        <div
          className="border rounded p-3 mb-3"
          key={index}
        >

          <input
            className="form-control mb-2"
            placeholder="Company Name"
            name="company"
            value={exp.company}
            onChange={(e)=>handleChange(index,e)}
          />

          <input
            className="form-control mb-2"
            placeholder="Job Title"
            name="position"
            value={exp.position}
            onChange={(e)=>handleChange(index,e)}
          />

          <input
            className="form-control mb-2"
            placeholder="Duration"
            name="duration"
            value={exp.duration}
            onChange={(e)=>handleChange(index,e)}
          />

          <textarea
            className="form-control mb-3"
            rows="3"
            placeholder="Work Description"
            name="description"
            value={exp.description}
            onChange={(e)=>handleChange(index,e)}
          />

          <button
            className="btn btn-danger"
            type="button"
            onClick={()=>removeExperience(index)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );

}

export default ExperienceSection;