function SocialLinksSection({ resumeData, setResumeData }) {

  const handleChange = (e) => {

    setResumeData({
      ...resumeData,
      social: {
        ...resumeData.social,
        [e.target.name]: e.target.value
      }
    });

  };

  return (

    <div className="card shadow-sm p-4 mb-4">

      <h4 className="mb-4">
        🔗 Social Links
      </h4>

      <input
        type="url"
        className="form-control mb-3"
        placeholder="LinkedIn Profile"
        name="linkedin"
        value={resumeData.social.linkedin}
        onChange={handleChange}
      />

      <input
        type="url"
        className="form-control mb-3"
        placeholder="GitHub Profile"
        name="github"
        value={resumeData.social.github}
        onChange={handleChange}
      />

      <input
        type="url"
        className="form-control mb-3"
        placeholder="Portfolio Website"
        name="portfolio"
        value={resumeData.social.portfolio}
        onChange={handleChange}
      />

      <input
        type="url"
        className="form-control mb-3"
        placeholder="LeetCode Profile"
        name="leetcode"
        value={resumeData.social.leetcode}
        onChange={handleChange}
      />

      <input
        type="url"
        className="form-control mb-3"
        placeholder="HackerRank Profile"
        name="hackerrank"
        value={resumeData.social.hackerrank}
        onChange={handleChange}
      />

      <input
        type="url"
        className="form-control mb-3"
        placeholder="Twitter / X Profile"
        name="twitter"
        value={resumeData.social.twitter}
        onChange={handleChange}
      />

      <input
        type="url"
        className="form-control"
        placeholder="Instagram Profile"
        name="instagram"
        value={resumeData.social.instagram}
        onChange={handleChange}
      />

    </div>

  );

}

export default SocialLinksSection;