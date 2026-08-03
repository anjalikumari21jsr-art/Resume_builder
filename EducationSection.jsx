function EducationSection({ resumeData, setResumeData }) {

  const handleChange = (index, e) => {

    const values = [...resumeData.education];

    values[index][e.target.name] = e.target.value;

    setResumeData({
      ...resumeData,
      education: values
    });

  };

  const addEducation = () => {

    setResumeData({
      ...resumeData,
      education: [
        ...resumeData.education,
        {
          college: "",
          degree: "",
          year: "",
          cgpa: ""
        }
      ]
    });

  };

  const removeEducation = (index) => {

    const values = [...resumeData.education];

    values.splice(index, 1);

    setResumeData({
      ...resumeData,
      education: values
    });

  };

  return (

    <div className="card shadow-sm p-4 mb-4">

      <div className="d-flex justify-content-between align-items-center mb-3">

        <h4>🎓 Education</h4>

        <button
          type="button"
          className="btn btn-success"
          onClick={addEducation}
        >
          + Add
        </button>

      </div>

      {resumeData.education.map((edu, index) => (

        <div
          className="border rounded p-3 mb-3"
          key={index}
        >

          <input
            className="form-control mb-2"
            placeholder="College / University"
            name="college"
            value={edu.college}
            onChange={(e) => handleChange(index, e)}
          />

          <input
            className="form-control mb-2"
            placeholder="Degree"
            name="degree"
            value={edu.degree}
            onChange={(e) => handleChange(index, e)}
          />

          <input
            className="form-control mb-2"
            placeholder="Passing Year"
            name="year"
            value={edu.year}
            onChange={(e) => handleChange(index, e)}
          />

          <input
            className="form-control mb-3"
            placeholder="CGPA / Percentage"
            name="cgpa"
            value={edu.cgpa}
            onChange={(e) => handleChange(index, e)}
          />

          <button
            type="button"
            className="btn btn-danger"
            onClick={() => removeEducation(index)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );

}

export default EducationSection;