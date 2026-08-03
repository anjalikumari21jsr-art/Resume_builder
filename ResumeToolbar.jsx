import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function ResumeToolbar({
  previewRef,
  resumeData,
  setResumeData,
  onGenerateAI,
}) {

  const downloadPDF = async () => {

    const element = previewRef.current;

    const canvas = await html2canvas(element,{
      scale:2
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p","mm","a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save("Resume.pdf");

  };

  const saveResume = () => {

    const allResumes =
      JSON.parse(localStorage.getItem("resumes")) || [];

    allResumes.push(resumeData);

    localStorage.setItem(
      "resumes",
      JSON.stringify(allResumes)
    );

    alert("Resume Saved");

  };

  const clearResume = () => {

    if(window.confirm("Clear Resume?")){

      setResumeData({

        personal:{
          fullName:"",
          email:"",
          phone:"",
          address:"",
          objective:"",
          image:""
        },

        education:[],

        experience:[],

        projects:[],

        skills:[],

        languages:[],

        social:{
          linkedin:"",
          github:"",
          portfolio:"",
          leetcode:"",
          hackerrank:"",
          twitter:"",
          instagram:""
        }

      });

    }

  };

  return (

<div className="card shadow p-3 mb-4">

<div className="row g-2">

<div className="col">

<button
className="btn btn-success w-100"
onClick={saveResume}
>

💾 Save

</button>

</div>

<div className="col">

<button
className="btn btn-danger w-100"
onClick={downloadPDF}
>

📥 PDF

</button>

</div>

<div className="col">

<button
className="btn btn-warning w-100"
onClick={clearResume}
>

🗑 Clear

</button>

</div>

<div className="col">

<button
className="btn btn-primary w-100"
onClick={onGenerateAI}
>

🤖 AI

</button>

</div>

</div>

</div>

  );

}

export default ResumeToolbar;