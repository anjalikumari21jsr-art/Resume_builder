import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-primary shadow fixed-top"
      style={{ height: "70px" }}
    >
      <div className="container-fluid">

        <Link className="navbar-brand fw-bold fs-4" to="/dashboard">
          AI Job Portal
        </Link>

        <form className="d-flex w-50">
          <input
            className="form-control"
            type="search"
            placeholder="Search Jobs..."
          />
        </form>

        <div className="d-flex align-items-center">

          <button className="btn btn-light me-3">
            🔔
          </button>

          <Link
            to="/dashboard/profile"
            className="btn btn-outline-light me-2"
          >
            Profile
          </Link>

          <Link
            to="/login"
            className="btn btn-warning"
          >
            Logout
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;