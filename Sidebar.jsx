import { NavLink } from "react-router-dom";

function Sidebar() {

  return (

    <div
      className="dashboard-sidebar"
      style={{
        width: "250px",
        height: "calc(100vh - 70px)",
        top: "70px",
        left: 0,
        overflowY: "auto",
        overflowX: "hidden",
        position: "fixed",
        background: "#403b38",
        color: "#fff",
      }}
    >

      <div className="p-3">

        <h5 className="text-center mb-4">
          Dashboard
        </h5>

        <NavLink className="nav-link text-white mb-2" to="/dashboard">
          🏠 Dashboard
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/profile">
          👤 My Profile
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/resume-builder">
          📄 Resume Builder
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/my-resumes">
          📁 My Resumes
        </NavLink>

        <hr />

        <small className="text-uppercase text-muted">
          Jobs
        </small>

        <NavLink className="nav-link text-white mb-2 mt-2" to="/dashboard/jobs">
          💼 Job Listings
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/search">
          🔍 Search Jobs
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/applied">
          📨 Applied Jobs
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/saved">
          ❤️ Saved Jobs
        </NavLink>

        <hr />

        <small className="text-uppercase text-muted">
          AI Tools
        </small>

        <NavLink className="nav-link text-white mb-2 mt-2" to="/dashboard/ai">
          🤖 AI Resume Assistant
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/notifications">
          🔔 Notifications
        </NavLink>

        <NavLink className="nav-link text-white mb-2" to="/dashboard/settings">
          ⚙️ Settings
        </NavLink>

      </div>

    </div>

  );
}

export default Sidebar;