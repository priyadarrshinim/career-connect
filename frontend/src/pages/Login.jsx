
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [role, setRole] = useState("candidate");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Temporary frontend navigation.
        // Authentication will be connected to Spring Boot later.
       navigate("/dashboard", { state: { role } });
    };

    return (
        <div className="cc-login-page">

            <div className="cc-login-container">

                <div className="cc-login-info">

                    <Link to="/" className="cc-login-brand">
                        CAREER<span>CONNECT</span>
                    </Link>

                    <p className="cc-login-eyebrow">
                        WELCOME BACK
                    </p>

                    <h1>
                        Your next opportunity
                        <span> awaits.</span>
                    </h1>

                    <p className="cc-login-description">
                        Sign in to continue your journey. Discover opportunities,
                        connect through skills and take the next step in your career.
                    </p>

                    <div className="cc-login-benefits">
                        <p>✓ Pick up where you left off</p>
                        <p>✓ Explore relevant opportunities</p>
                        <p>✓ Build meaningful connections</p>
                    </div>

                </div>

                <div className="cc-login-form-card">

                    <div className="cc-login-heading">
                        <span>YOUR CAREER CONNECT ACCOUNT</span>
                        <h2>Sign in</h2>
                        <p>Enter your account details to continue.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="cc-form-field">
                            <label>Sign in as</label>

                            <div className="cc-login-role-selection">

                                <button
                                    type="button"
                                    className={role === "candidate" ? "active" : ""}
                                    onClick={() => setRole("candidate")}
                                >
                                    Candidate
                                </button>

                                <button
                                    type="button"
                                    className={role === "recruiter" ? "active" : ""}
                                    onClick={() => setRole("recruiter")}
                                >
                                    Recruiter
                                </button>

                            </div>
                        </div>

                        <div className="cc-form-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                required
                            />
                        </div>

                        <div className="cc-form-field">
                            <label>Password</label>

                            <div className="cc-login-password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="cc-password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <div className="cc-login-options">
                            <label>
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <Link to="/forgot-password">
                                Forgot password?
                            </Link>
                        </div>

                        <button type="submit" className="cc-login-submit">
                            Sign In <span>→</span>
                        </button>

                    </form>

                    <p className="cc-login-register">
                        Don't have an account?
                        <Link to="/register"> Create an account</Link>
                    </p>

                </div>

            </div>

            <div className="cc-login-footer">
                © 2026 Career Connect. Building meaningful career connections.
            </div>

        </div>
    );
}

export default Login;
