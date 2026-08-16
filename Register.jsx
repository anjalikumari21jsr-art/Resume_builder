import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../../assets/styles/Auth.css";

function Register() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });

    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };


  const validateForm = () => {

    const newErrors = {};

    if (!user.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!user.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!user.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(user.phone)) {
      newErrors.phone = "Phone number must contain 10 digits.";
    }

    if (!user.password) {
      newErrors.password = "Password is required.";
    } else if (user.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please correct the highlighted fields.");
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(user)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Registration failed.");
        return;
      }

      toast.success("Registration successful!");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (error) {

      console.error(error);

      toast.error(
        "Unable to connect to the server."
      );

    }
  };


  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2 className="text-center mb-4">
          Create Account
        </h2>

        <form
          onSubmit={handleSubmit}
          noValidate
        >

          {/* NAME */}

          <div className="mb-3">

            <label className="form-label">
              Full Name
            </label>

            <input
              name="name"
              type="text"
              className={`form-control ${
                errors.name ? "is-invalid" : ""
              }`}
              placeholder="Enter your full name"
              value={user.name}
              onChange={handleChange}
            />

            {errors.name && (
              <div className="invalid-feedback">
                {errors.name}
              </div>
            )}

          </div>


          {/* EMAIL */}

          <div className="mb-3">

            <label className="form-label">
              Email
            </label>

            <input
              name="email"
              type="email"
              className={`form-control ${
                errors.email ? "is-invalid" : ""
              }`}
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
            />

            {errors.email && (
              <div className="invalid-feedback">
                {errors.email}
              </div>
            )}

          </div>


          {/* PHONE */}

          <div className="mb-3">

            <label className="form-label">
              Phone
            </label>

            <input
              name="phone"
              type="tel"
              maxLength="10"
              className={`form-control ${
                errors.phone ? "is-invalid" : ""
              }`}
              placeholder="Enter 10-digit phone number"
              value={user.phone}
              onChange={handleChange}
            />

            {errors.phone && (
              <div className="invalid-feedback">
                {errors.phone}
              </div>
            )}

          </div>


          {/* PASSWORD */}

          <div className="mb-3">

            <label className="form-label">
              Password
            </label>

            <input
              name="password"
              type="password"
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
              placeholder="Enter password"
              value={user.password}
              onChange={handleChange}
            />

            {errors.password && (
              <div className="invalid-feedback">
                {errors.password}
              </div>
            )}

          </div>


          <button
            type="submit"
            className="btn auth-btn w-100"
          >
            Register
          </button>

        </form>


        <p className="text-center mt-3">

          Already have an account?{" "}

          <button
            type="button"
            className="btn btn-link"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </p>

      </div>

    </div>

  );
}

export default Register;