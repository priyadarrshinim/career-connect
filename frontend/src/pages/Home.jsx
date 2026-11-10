import React from "react";
import {Link} from "react-router-dom";

function Home() {
    return(
        <div className="home">


            <p>
                Track your job applications, manage interviews
                and stay organised throughout your job search.
            </p>

            <Link to="/register">
                Get Started
            </Link>

        </div>
    )
}

export default Home;