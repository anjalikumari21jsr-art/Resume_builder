function ResumeForm({ resumeData, setResumeData }) {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setResumeData({
      ...resumeData,
      [name]: value
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        setResumeData({
          ...resumeData,
          image: reader.result
        });
      };

      reader.readAsDataURL(file);
    }
  };

  const saveResume = () => {
    localStorage.setItem(
      "resumeData",
      JSON.stringify(resumeData)
    );

    alert("Resume Saved Successfully");
  };

  return (
    <div className="card shadow p-4">

      <h3 className="mb-4">
        Resume Builder
      </h3>

      <input
        className="form-control mb-3"
        placeholder="Full Name"
        name="fullName"
        value={resumeData.fullName}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Email"
        name="email"
        value={resumeData.email}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Phone"
        name="phone"
        value={resumeData.phone}
        onChange={handleChange}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Address"
        rows="2"
        name="address"
        value={resumeData.address}
        onChange={handleChange}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Career Objective"
        rows="4"
        name="objective"
        value={resumeData.objective}
        onChange={handleChange}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Skills (comma separated)"
        rows="3"
        name="skills"
        value={resumeData.skills}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Languages"
        name="languages"
        value={resumeData.languages}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="LinkedIn URL"
        name="linkedin"
        value={resumeData.linkedin}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="GitHub URL"
        name="github"
        value={resumeData.github}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Portfolio URL"
        name="portfolio"
        value={resumeData.portfolio}
        onChange={handleChange}
      />

      <input
        type="file"
        className="form-control mb-3"
        accept="image/*"
        onChange={handleImage}
      />

      <button
        className="btn btn-primary w-100"
        onClick={saveResume}
      >
        Save Resume
      </button>

    </div>
  );
}

export default ResumeForm;