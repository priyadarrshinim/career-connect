
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [role, setRole] = useState("candidate");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setError("");

        // Temporary frontend navigation.
        // Actual registration will be connected to Spring Boot later.
        navigate("/dashboard", { state: { role } });
    };

    return (
        <div className="cc-register-page">

            <div className="cc-register-container">

                <div className="cc-register-info">
                    <Link to="/" className="cc-register-brand">
                        CAREER<span>CONNECT</span>
                    </Link>

                    <p className="cc-register-eyebrow">
                        YOUR NEXT CHAPTER STARTS HERE
                    </p>

                    <h1>
                        Make your next
                        <span> career move.</span>
                    </h1>

                    <p className="cc-register-description">
                        Join Career Connect and discover opportunities
                        through meaningful skill-based connections.
                    </p>

                    <div className="cc-register-benefits">
                        <p>✓ Discover relevant opportunities</p>
                        <p>✓ Connect through your skills</p>
                        <p>✓ Move forward with confidence</p>
                    </div>
                </div>

                <div className="cc-register-form-card">

                    <div className="cc-register-heading">
                        <span>CREATE YOUR ACCOUNT</span>
                        <h2>Get started</h2>
                        <p>First, tell us how you want to use Career Connect.</p>
                    </div>

                    <div className="cc-role-selection">

                        <button
                            type="button"
                            className={`cc-role-option ${role === "candidate" ? "active" : ""}`}
                            onClick={() => setRole("candidate")}
                        >
                            <span className="cc-role-icon">♙</span>
                            <span>
                                <strong>Candidate</strong>
                                <small>Looking for opportunities</small>
                            </span>
                        </button>

                        <button
                            type="button"
                            className={`cc-role-option ${role === "recruiter" ? "active" : ""}`}
                            onClick={() => setRole("recruiter")}
                        >
                            <span className="cc-role-icon">▣</span>
                            <span>
                                <strong>Recruiter</strong>
                                <small>Looking for talent</small>
                            </span>
                        </button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="cc-form-field">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="cc-form-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                required
                            />
                        </div>

                        {role === "recruiter" && (
                            <>
                                <div className="cc-form-field">
                                    <label>Company Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your company name"
                                        required
                                    />
                                </div>

                                <div className="cc-form-field">
                                    <label>Job Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. HR Manager"
                                        required
                                    />
                                </div>
                            </>
                        )}

                        {role === "candidate" && (
                            <div className="cc-form-field">
                                <label>Key Skills</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Java, React, SQL"
                                    required
                                />
                                <small className="cc-field-hint">
                                    Separate your skills with commas.
                                </small>
                            </div>
                        )}

                        <div className="cc-form-field">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength="6"
                            />
                        </div>

                        <div className="cc-form-field">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                placeholder="Re-enter your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                minLength="6"
                            />
                        </div>

                        {error && (
                            <p className="cc-register-error">{error}</p>
                        )}

                        <button type="submit" className="cc-register-submit">
                            Create Account <span>→</span>
                        </button>

                    </form>

                    <p className="cc-register-login">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>

                </div>
            </div>

            <div className="cc-register-footer">
                © 2026 Career Connect. Building meaningful career connections.
            </div>

        </div>
    );
}

export default Register;
