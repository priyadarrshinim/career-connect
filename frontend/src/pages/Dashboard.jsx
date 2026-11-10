import React from "react";
import "./Dashboard.css";

function Dashboard() {
    return (
        <div>
        <div className="dashboard">
            <h1>Welcome to Career Connect!</h1><br/>
            <p>Track your job application journey here</p>
            <div className="total">
               <h4>Total applications</h4>
               <h6 className="totalno">10</h6> 
            </div>
            <div className="inprogress">
               <h4>Under review</h4>
               <h6 className="inprogno">7</h6> 
            </div>
            <div className="interview">
               <h4>Interview Scheduled</h4>
               <h6 className="interviewno">2</h6> 
            </div>
            <div className="rejected">
               <h4>Rejected</h4>
               <h6 className="rejectedno">0</h6> 
            </div>
        </div>    
        <div className="applications">
            <h3>List of applications submitted so far</h3>
            <table>
                <thead>
                    <tr>
                        <td>Company</td>
                        <td>Role</td>
                        <td>Applied On</td>
                        <td>Status</td>
                    </tr>
                </thead>
                 <tbody>
                        <tr>
                            <td>Infosys</td>
                            <td>Java Developer</td>
                            <td>01-Nov-2026</td>
                            <td>Under Review</td>
                        </tr>

                        <tr>
                            <td>TCS</td>
                            <td>Software Engineer</td>
                            <td>28-Oct-2026</td>
                            <td>Interview</td>
                        </tr>

                        <tr>
                            <td>Wipro</td>
                            <td>Java Developer</td>
                            <td>25-Oct-2026</td>
                            <td>Applied</td>
                        </tr>
                    </tbody>
            </table>
        </div>
        </div>
    );
}

export default Dashboard;