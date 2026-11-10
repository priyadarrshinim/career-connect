import React from "react";
import "./Navbar.css";
import {Link} from "react-router-dom";


function Navbar() {
    return (
        <>
            <nav className="navbar">

                <div className="logo">
                    CAREER CONNECT
                </div>

                <div className="title">
                    <h3>Connecting talent with opportunity</h3>
                </div>

                <div className="nav-links">
                    <Link to="/register">Register</Link>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/login">Login</Link>
                </div>

            </nav>

            <div className="home">
                <Link to="/Home">Home</Link>
                <Link to="/about">About Us</Link>
                <Link to="/job">Job Applications</Link>
                <Link to="/FindJob">Find Jobs</Link>
            </div>
        </>
    );
}




export default Navbar;