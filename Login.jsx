import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../../assets/styles/Auth.css";

function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });

    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };


  const validateForm = () => {

    const newErrors = {};

    if (!loginData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!loginData.password) {
      newErrors.password = "Password is required.";
    } else if (loginData.password.length < 6) {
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
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(loginData)
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {

        toast.error(
          data.message || "Invalid email or password."
        );

        return;
      }


      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );


      toast.success("Login successful!");


      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);


    } catch (error) {

      console.error("Login error:", error);

      toast.error(
        "Unable to connect to the server."
      );
    }
  };


  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2 className="text-center mb-4">
          Welcome Back
        </h2>


        <p className="text-center text-muted mb-4">
          Login to your AI Job Portal account
        </p>


        <form
          onSubmit={handleSubmit}
          noValidate
        >

          {/* EMAIL */}

          <div className="mb-3">

            <label className="form-label">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              className={`form-control ${
                errors.email ? "is-invalid" : ""
              }`}
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleChange}
            />

            {errors.email && (
              <div className="invalid-feedback">
                {errors.email}
              </div>
            )}

          </div>


          {/* PASSWORD */}

          <div className="mb-3">

            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleChange}
            />

            {errors.password && (
              <div className="invalid-feedback">
                {errors.password}
              </div>
            )}

          </div>


          {/* REMEMBER ME */}

          <div className="form-check mb-4">

            <input
              type="checkbox"
              className="form-check-input"
              id="rememberMe"
            />

            <label
              className="form-check-label"
              htmlFor="rememberMe"
            >
              Remember me
            </label>

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="btn auth-btn w-100"
          >
            Login
          </button>

        </form>


        {/* REGISTER */}

        <p className="text-center mt-4">

          Don't have an account?{" "}

          <button
            type="button"
            className="btn btn-link"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>

        </p>

      </div>

    </div>

  );
}

export default Login;