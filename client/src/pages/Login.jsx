import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true); 
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        if (isLogin) {
            const res = await axios.post(`${baseURL}/users/login`, {
                email: formData.email,
                password: formData.password
            });
            console.log(res);
            localStorage.setItem('user', JSON.stringify(res.data));
            setMessage(`Welcome Back ${res.data.name}`);
            if (res.data.isAdmin) {
                setTimeout(() => navigate("/admin/dashboard"), 1000);
            }
            else {
                setTimeout(() => navigate("/"), 1000);
            }
        } else {
            if (formData.password != formData.confirmPassword) {
                setMessage("Password do not match");
                setLoading(false);
                return;
            }

            const res = await axios.post(`${baseURL}/users/signup`, {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            localStorage.setItem('user', JSON.stringify(res.data));
            setMessage("Signup Successful. Redirecting...");
            setTimeout(() => navigate("/"), 1000);
        }
    } catch (error) {
        setMessage(error.response?.data?.message || "Something went wrong");
        setLoading(false);
    }
}


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setMessage("");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card p-4"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "16px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
        }}
      >
        <h3 className="text-center fw-bold mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h3>
        <p className="text-center text-muted mb-4">
          {isLogin ? "Login to your account" : "Sign up to get started"}
        </p>

        {message && <div className="alert alert-warning p-2 text-center">{message}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control py-2"
                placeholder="Enter your full name"
                onChange={handleChange}
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label fw-semibold">Email address</label>
            <input
              type="email"
              name="email"
              className="form-control py-2"
              placeholder="Enter your email"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className="form-control py-2"
              placeholder="Enter password"
              onChange={handleChange}
            />
          </div>

          {!isLogin && (
            <div className="mb-3">
              <label className="form-label fw-semibold">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control py-2"
                placeholder="Re-enter password"
                onChange={handleChange}
              />
            </div>
          )}

          {isLogin && (
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="rememberMe" />
                <label className="form-check-label small" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <Link className="small text-decoration-none fw-semibold">
                Forgot password?
              </Link>
            </div>
          )}

          <button
            className="btn btn-primary w-100 py-2 fw-semibold"
            type="submit"
            disabled={loading}
            style={{ borderRadius: "8px" }}
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
          </button>

          <p className="text-center mt-3 mb-0">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              type="button"
              className="btn btn-link p-0 fw-semibold text-decoration-none"
              onClick={toggleForm}
            >
              {isLogin ? " Register" : " Login"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
