function PersonalInfo({ resumeData, setResumeData }) {
  const handleChange = (e) => {
    setResumeData({
      ...resumeData,
      personal: {
        ...resumeData.personal,
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        setResumeData({
          ...resumeData,
          personal: {
            ...resumeData.personal,
            image: reader.result,
          },
        });
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="card shadow-sm p-4 mb-4">

      <h4 className="mb-4">👤 Personal Information</h4>

      <div className="text-center mb-3">

        <img
          src={
            resumeData.personal.image ||
            "https://via.placeholder.com/120"
          }
          alt="Profile"
          className="rounded-circle border"
          width="120"
          height="120"
        />

        <input
          type="file"
          className="form-control mt-3"
          accept="image/*"
          onChange={handleImage}
        />

      </div>

      <div className="row">

        <div className="col-md-6">
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Full Name"
            name="fullName"
            value={resumeData.personal.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            name="email"
            value={resumeData.personal.email}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Phone Number"
            name="phone"
            value={resumeData.personal.phone}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Address"
            name="address"
            value={resumeData.personal.address}
            onChange={handleChange}
          />
        </div>

      </div>

      <textarea
        className="form-control"
        rows="5"
        placeholder="Career Objective"
        name="objective"
        value={resumeData.personal.objective}
        onChange={handleChange}
      />

    </div>
  );
}

export default PersonalInfo;