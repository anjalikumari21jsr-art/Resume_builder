function ProgressBar({ resumeData }) {

  let completed = 0;
  const total = 7;

  if (resumeData.personal.fullName) completed++;
  if (resumeData.education.length > 0) completed++;
  if (resumeData.experience.length > 0) completed++;
  if (resumeData.projects.length > 0) completed++;
  if (resumeData.skills.length > 0) completed++;
  if (resumeData.languages.length > 0) completed++;
  if (resumeData.social.linkedin) completed++;

  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="card shadow-sm p-3 mb-4">

      <h5>Resume Completion</h5>

      <div className="progress">

        <div
          className="progress-bar bg-success"
          role="progressbar"
          style={{ width: `${percentage}%` }}
        >
          {percentage}%
        </div>

      </div>

    </div>
  );
}

export default ProgressBar;