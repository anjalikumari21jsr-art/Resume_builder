import { useState } from "react";

function LanguageSection({ resumeData, setResumeData }) {

  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("Fluent");

  const addLanguage = () => {

    if (language.trim() === "") return;

    setResumeData({
      ...resumeData,
      languages: [
        ...resumeData.languages,
        {
          language,
          level
        }
      ]
    });

    setLanguage("");
    setLevel("Fluent");
  };

  const removeLanguage = (index) => {

    const data = [...resumeData.languages];

    data.splice(index, 1);

    setResumeData({
      ...resumeData,
      languages: data
    });

  };

  return (

    <div className="card shadow-sm p-4 mb-4">

      <h4 className="mb-3">
        🌍 Languages
      </h4>

      <div className="row">

        <div className="col-md-5">

          <input
            className="form-control"
            placeholder="Language"
            value={language}
            onChange={(e)=>setLanguage(e.target.value)}
          />

        </div>

        <div className="col-md-4">

          <select
            className="form-select"
            value={level}
            onChange={(e)=>setLevel(e.target.value)}
          >

            <option>Native</option>

            <option>Fluent</option>

            <option>Intermediate</option>

            <option>Beginner</option>

          </select>

        </div>

        <div className="col-md-3">

          <button
            className="btn btn-success w-100"
            onClick={addLanguage}
            type="button"
          >
            Add
          </button>

        </div>

      </div>

      <div className="mt-4">

        {resumeData.languages.map((item,index)=>(

          <div
            key={index}
            className="d-flex justify-content-between align-items-center border rounded p-2 mb-2"
          >

            <div>

              <strong>{item.language}</strong>

              <br/>

              <small>{item.level}</small>

            </div>

            <button
              className="btn btn-danger btn-sm"
              onClick={()=>removeLanguage(index)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default LanguageSection;