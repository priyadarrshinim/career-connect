
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="cc-home">

            {/* HERO SECTION */}
            <section className="cc-hero">

                <div className="cc-hero-content">

                    <div className="cc-eyebrow">
                        <span className="cc-live-dot"></span>
                        THE FUTURE OF SMARTER HIRING
                    </div>

                    <h1>
                        Talent meets
                        <span> opportunity.</span>
                        <br />
                        Careers move
                        <span> forward.</span>
                    </h1>

                    <p className="cc-hero-description">
                        A smarter way for candidates to discover
                        opportunities and recruiters to find the
                        right talent. Better connections start here.
                    </p>

                    <div className="cc-hero-actions">
                        <Link to="/register" className="cc-btn-primary">
                            Get Started <span>↗</span>
                        </Link>

                        <Link to="/FindJob" className="cc-btn-outline">
                            Explore Opportunities
                        </Link>
                    </div>

                    <div className="cc-hero-note">
                        <span>01</span>
                        <p>One platform. Two possibilities. Better careers.</p>
                    </div>

                </div>

                {/* MATCHING VISUAL */}
                <div className="cc-hero-visual">

                    <div className="cc-orbit cc-orbit-one"></div>
                    <div className="cc-orbit cc-orbit-two"></div>

                    <div className="cc-match-card">

                        <div className="cc-card-header">
                            <div>
                                <span className="cc-card-label">
                                    CAREER CONNECT MATCH
                                </span>
                                <h3>Opportunity found</h3>
                            </div>

                            <span className="cc-card-status">
                                ● Active
                            </span>
                        </div>

                        <div className="cc-match-score">
                            <div className="cc-score-circle">
                                <div>
                                    <strong>92%</strong>
                                    <small>Match</small>
                                </div>
                            </div>

                            <div className="cc-score-details">
                                <h4>Java Developer</h4>
                                <p>Full Stack Engineering</p>
                                <span>Illustrative match</span>
                            </div>
                        </div>

                        <div className="cc-card-divider"></div>

                        <div className="cc-skills-heading">
                            <span>SKILL COMPATIBILITY</span>
                            <span>4 of 5 skills</span>
                        </div>

                        <div className="cc-skill-list">
                            <span>Java <b>✓</b></span>
                            <span>Spring Boot <b>✓</b></span>
                            <span>React <b>✓</b></span>
                            <span>MySQL <b>✓</b></span>
                            <span>Microservices <b>+</b></span>
                        </div>

                        <div className="cc-card-footer">
                            <span>Designed for better connections</span>
                            <span>✦</span>
                        </div>

                    </div>

                    <div className="cc-floating-tag cc-tag-top">
                        <span className="cc-tag-icon">✦</span>
                        Skill-based matching
                    </div>

                    <div className="cc-floating-tag cc-tag-bottom">
                        <span className="cc-tag-check">✓</span>
                        Find your next opportunity
                    </div>

                </div>

                <div className="cc-hero-index">
                    <span>01 / 04</span>
                    <div></div>
                    <span>CAREER CONNECT</span>
                </div>

            </section>


            {/* INTRO STRIP */}
            <section className="cc-intro-strip">

                <div>
                    <span className="cc-strip-number">01</span>
                    <p>Discover opportunities</p>
                </div>

                <div>
                    <span className="cc-strip-number">02</span>
                    <p>Find relevant talent</p>
                </div>

                <div>
                    <span className="cc-strip-number">03</span>
                    <p>Build meaningful connections</p>
                </div>

            </section>


            {/* PLATFORM SECTION */}
            <section className="cc-platform-section">

                <div className="cc-section-heading">
                    <span className="cc-section-label">
                        ONE PLATFORM. TWO JOURNEYS.
                    </span>

                    <h2>
                        Different goals.
                        <br />
                        <span>One connection.</span>
                    </h2>

                    <p>
                        Whether you're looking for your next career
                        opportunity or searching for exceptional
                        talent, Career Connect brings both sides together.
                    </p>
                </div>

                <div className="cc-audience-grid">

                    {/* CANDIDATE */}
                    <div className="cc-audience-card cc-candidate-card">

                        <div className="cc-audience-top">
                            <span className="cc-audience-number">01</span>
                            <span className="cc-audience-icon">↗</span>
                        </div>

                        <div className="cc-audience-content">
                            <span className="cc-audience-label">
                                FOR CANDIDATES
                            </span>

                            <h3>
                                Your skills.
                                <br />
                                Your next chapter.
                            </h3>

                            <p>
                                Discover relevant opportunities,
                                showcase your abilities and keep
                                your career journey organised.
                            </p>

                            <Link to="/register" className="cc-text-link">
                                Start your journey <span>→</span>
                            </Link>
                        </div>

                        <div className="cc-card-decoration">
                            TALENT
                        </div>

                    </div>


                    {/* RECRUITER */}
                    <div className="cc-audience-card cc-recruiter-card">

                        <div className="cc-audience-top">
                            <span className="cc-audience-number">02</span>
                            <span className="cc-audience-icon">↗</span>
                        </div>

                        <div className="cc-audience-content">
                            <span className="cc-audience-label">
                                FOR RECRUITERS
                            </span>

                            <h3>
                                Find talent.
                                <br />
                                Move forward.
                            </h3>

                            <p>
                                Discover relevant candidates,
                                manage applications and create
                                a more effective hiring journey.
                            </p>

                            <Link to="/register" className="cc-text-link">
                                Find your talent <span>→</span>
                            </Link>
                        </div>

                        <div className="cc-card-decoration">
                            POTENTIAL
                        </div>

                    </div>

                </div>

            </section>


            {/* MATCHING FEATURE */}
            <section className="cc-matching-section">

                <div className="cc-matching-left">

                    <span className="cc-section-label">
                        THE CAREER CONNECT DIFFERENCE
                    </span>

                    <h2>
                        Not just another
                        <span> job search.</span>
                    </h2>

                    <p>
                        The right opportunity is more than a job title.
                        It's about finding a connection between skills,
                        experience and what a role actually needs.
                    </p>

                    <Link to="/FindJob" className="cc-btn-primary">
                        Explore Jobs <span>↗</span>
                    </Link>

                </div>

                <div className="cc-matching-right">

                    <div className="cc-feature-row">
                        <span className="cc-feature-number">01</span>
                        <div>
                            <h3>Skills-first discovery</h3>
                            <p>Explore opportunities based on relevant skills.</p>
                        </div>
                        <span className="cc-feature-arrow">↗</span>
                    </div>

                    <div className="cc-feature-row">
                        <span className="cc-feature-number">02</span>
                        <div>
                            <h3>Transparent compatibility</h3>
                            <p>Understand why a candidate and role match.</p>
                        </div>
                        <span className="cc-feature-arrow">↗</span>
                    </div>

                    <div className="cc-feature-row">
                        <span className="cc-feature-number">03</span>
                        <div>
                            <h3>Organised hiring journey</h3>
                            <p>Keep applications and recruitment activities connected.</p>
                        </div>
                        <span className="cc-feature-arrow">↗</span>
                    </div>

                </div>

            </section>


            {/* HOW IT WORKS */}
            <section className="cc-process-section">

                <div className="cc-process-heading">
                    <span className="cc-section-label">
                        SIMPLE BY DESIGN
                    </span>

                    <h2>
                        Make your next move
                        <span> count.</span>
                    </h2>
                </div>

                <div className="cc-process-grid">

                    <div className="cc-process-card">
                        <span>01</span>
                        <div className="cc-process-icon">◎</div>
                        <h3>Create your profile</h3>
                        <p>
                            Build your professional presence and
                            highlight your skills or hiring needs.
                        </p>
                    </div>

                    <div className="cc-process-card">
                        <span>02</span>
                        <div className="cc-process-icon">⌘</div>
                        <h3>Discover connections</h3>
                        <p>
                            Explore opportunities and identify
                            relevant candidate-job matches.
                        </p>
                    </div>

                    <div className="cc-process-card">
                        <span>03</span>
                        <div className="cc-process-icon">↗</div>
                        <h3>Move forward</h3>
                        <p>
                            Manage applications, connect with
                            opportunities and progress your journey.
                        </p>
                    </div>

                </div>

            </section>


            {/* FINAL CTA */}
            <section className="cc-final-cta">

                <div>
                    <span>YOUR NEXT CHAPTER STARTS HERE</span>

                    <h2>
                        Ready for a better
                        <br />
                        connection?
                    </h2>
                </div>

                <Link to="/register" className="cc-cta-button">
                    Join Career Connect <span>↗</span>
                </Link>

            </section>


            {/* FOOTER */}
            <footer className="cc-footer">

                <div className="cc-footer-main">

                    <div className="cc-footer-brand">
                        <h3>CAREER<span>CONNECT.</span></h3>

                        <p>
                            Connecting talent with opportunity.
                            Creating better possibilities for everyone.
                        </p>
                    </div>

                    <div className="cc-footer-column">
                        <h4>EXPLORE</h4>
                        <Link to="/Home">Home</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/FindJob">Find Jobs</Link>
                    </div>

                    <div className="cc-footer-column">
                        <h4>GET STARTED</h4>
                        <Link to="/register">Register</Link>
                        <Link to="/login">Login</Link>
                        <Link to="/dashboard">Dashboard</Link>
                    </div>

                </div>

                <div className="cc-footer-bottom">
                    <span>© 2026 Career Connect</span>
                    <span>Built for better career connections.</span>
                </div>

            </footer>

        </div>
    );
}

export default Home;
