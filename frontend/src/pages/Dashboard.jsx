
import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
    const location = useLocation();
    const role = location.state?.role || "candidate";

    const isCandidate = role === "candidate";

    const candidateApplications = [
        {
            company: "Infosys",
            role: "Java Developer",
            date: "01-Nov-2026",
            status: "Under Review"
        },
        {
            company: "TCS",
            role: "Software Engineer",
            date: "28-Oct-2026",
            status: "Interview"
        },
        {
            company: "Wipro",
            role: "Java Developer",
            date: "25-Oct-2026",
            status: "Applied"
        }
    ];

    const recruiterApplications = [
        {
            candidate: "Arun Kumar",
            position: "Java Developer",
            experience: "3 Years",
            status: "New"
        },
        {
            candidate: "Priya Sharma",
            position: "React Developer",
            experience: "2 Years",
            status: "Shortlisted"
        },
        {
            candidate: "Rahul S",
            position: "Java Developer",
            experience: "4 Years",
            status: "Interview"
        }
    ];

    const stats = isCandidate
        ? [
            { label: "Total Applications", value: "10", color: "blue" },
            { label: "Under Review", value: "7", color: "purple" },
            { label: "Interviews", value: "2", color: "green" },
            { label: "Rejected", value: "0", color: "orange" }
        ]
        : [
            { label: "Active Job Posts", value: "5", color: "blue" },
            { label: "Applications Received", value: "48", color: "purple" },
            { label: "Shortlisted", value: "12", color: "green" },
            { label: "Interviews", value: "6", color: "orange" }
        ];

    return (
        <div className="cc-dashboard">

            <aside className="cc-dashboard-sidebar">

                <Link to="/" className="cc-dashboard-brand">
                    CAREER<span>CONNECT</span>
                </Link>

                <p className="cc-sidebar-label">WORKSPACE</p>

                <Link to="/dashboard" className="cc-sidebar-link active">
                    <span>▦</span> Dashboard
                </Link>

                {isCandidate ? (
                    <>
                        <Link to="/FindJob" className="cc-sidebar-link">
                            <span>⌕</span> Find Jobs
                        </Link>

                        <Link to="/Job" className="cc-sidebar-link">
                            <span>▤</span> My Applications
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/Job" className="cc-sidebar-link">
                            <span>▤</span> Manage Jobs
                        </Link>

                        <Link to="/FindJob" className="cc-sidebar-link">
                            <span>⌕</span> Find Candidates
                        </Link>
                    </>
                )}

                <div className="cc-sidebar-bottom">
                    <p>{isCandidate ? "CANDIDATE ACCOUNT" : "RECRUITER ACCOUNT"}</p>
                    <Link to="/login">Sign Out</Link>
                </div>

            </aside>

            <main className="cc-dashboard-main">

                <header className="cc-dashboard-header">
                    <div>
                        <span className="cc-dashboard-eyebrow">
                            YOUR WORKSPACE
                        </span>

                        <h1>
                            {isCandidate
                                ? "Welcome back, Candidate!"
                                : "Welcome back, Recruiter!"}
                        </h1>

                        <p>
                            {isCandidate
                                ? "Here's an overview of your job search journey."
                                : "Here's an overview of your hiring activity."}
                        </p>
                    </div>

                    <div className="cc-dashboard-profile">
                        <div className="cc-profile-avatar">
                            {isCandidate ? "C" : "R"}
                        </div>
                        <div>
                            <strong>{isCandidate ? "Candidate" : "Recruiter"}</strong>
                            <small>{role}</small>
                        </div>
                    </div>
                </header>

                <section className="cc-dashboard-stats">

                    {stats.map((item, index) => (
                        <div className="cc-stat-card" key={index}>
                            <div className={`cc-stat-icon ${item.color}`}>
                                {["◫", "◷", "✓", "↗"][index]}
                            </div>

                            <p>{item.label}</p>
                            <h2>{item.value}</h2>
                        </div>
                    ))}

                </section>

                <section className="cc-dashboard-section">

                    <div className="cc-section-top">
                        <div>
                            <span className="cc-dashboard-eyebrow">
                                {isCandidate ? "APPLICATION TRACKER" : "HIRING ACTIVITY"}
                            </span>

                            <h2>
                                {isCandidate
                                    ? "Recent Applications"
                                    : "Recent Candidates"}
                            </h2>
                        </div>

                        <Link to={isCandidate ? "/FindJob" : "/Job"}>
                            {isCandidate ? "Explore Jobs →" : "Manage Jobs →"}
                        </Link>
                    </div>

                    <div className="cc-dashboard-table-wrapper">

                        <table className="cc-dashboard-table">

                            <thead>
                                {isCandidate ? (
                                    <tr>
                                        <th>Company</th>
                                        <th>Position</th>
                                        <th>Applied On</th>
                                        <th>Status</th>
                                    </tr>
                                ) : (
                                    <tr>
                                        <th>Candidate</th>
                                        <th>Position</th>
                                        <th>Experience</th>
                                        <th>Status</th>
                                    </tr>
                                )}
                            </thead>

                            <tbody>
                                {isCandidate
                                    ? candidateApplications.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.company}</td>
                                            <td>{item.role}</td>
                                            <td>{item.date}</td>
                                            <td>
                                                <span className="cc-status">
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                    : recruiterApplications.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.candidate}</td>
                                            <td>{item.position}</td>
                                            <td>{item.experience}</td>
                                            <td>
                                                <span className="cc-status">
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>

                        </table>

                    </div>

                </section>

                <section className="cc-dashboard-cta">
                    <div>
                        <h3>
                            {isCandidate
                                ? "Ready for your next opportunity?"
                                : "Looking for the right talent?"}
                        </h3>

                        <p>
                            {isCandidate
                                ? "Explore opportunities that match your skills."
                                : "Continue discovering candidates for your open roles."}
                        </p>
                    </div>

                    <Link to={isCandidate ? "/FindJob" : "/Job"}>
                        {isCandidate ? "Find Jobs →" : "Manage Hiring →"}
                    </Link>
                </section>

            </main>

        </div>
    );
}

export default Dashboard;
