import { useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";

function Register() {
       const navigate=useNavigate();
    return (
     
        <div className="register">
            <h1>Welcome to the Registration Page</h1>
            <h2>Enter your details</h2>

            <label>Full Name:</label>
            <input type="text" placeholder="Enter your full name" /><br/>

            <label>Age:</label>
            <input type="number" placeholder="Enter your age" /><br/>

            <label>Email ID:</label>
            <input type="email" placeholder="Enter your email ID" /><br/>

            <label>Password:</label>
            <input type="password" placeholder="Enter your password" /><br/>

            <label>Confirm Password:</label>
            <input type="password" placeholder="Confirm your password" /><br/>

            <button type="submit" onClick={()=>navigate("/dashboard")}>Register</button>
        </div>
    );
}

export default Register;
