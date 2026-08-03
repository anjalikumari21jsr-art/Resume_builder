import { useState } from "react";

function SkillSection({ resumeData, setResumeData }) {

  const [skill, setSkill] = useState("");

  const addSkill = () => {

    if (skill.trim() === "") return;

    setResumeData({
      ...resumeData,
      skills: [...resumeData.skills, skill]
    });

    setSkill("");
  };

  const removeSkill = (index) => {

    const skills = [...resumeData.skills];

    skills.splice(index, 1);

    setResumeData({
      ...resumeData,
      skills
    });

  };

  return (

    <div className="card shadow-sm p-4 mb-4">

      <h4 className="mb-3">
        ⭐ Skills
      </h4>

      <div className="input-group mb-3">

        <input
          className="form-control"
          placeholder="Enter Skill"
          value={skill}
          onChange={(e)=>setSkill(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={addSkill}
          type="button"
        >
          Add
        </button>

      </div>

      <div>

        {resumeData.skills.map((item,index)=>(

          <span
            key={index}
            className="badge bg-primary m-1 p-2"
          >

            {item}

            <button
              className="btn btn-sm text-white ms-2"
              onClick={()=>removeSkill(index)}
            >
              ×
            </button>

          </span>

        ))}

      </div>

    </div>

  );

}

export default SkillSection;