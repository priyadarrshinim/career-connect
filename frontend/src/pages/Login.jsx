import { useNavigate } from "react-router-dom";


function Login() {

    const navigate= useNavigate();
    return(
        <div className="login">
       <h1>Welcome to login page</h1>
       <h1>Login details</h1>
        <label>Username:</label>
        <input type="text" placeholder="Enter your username"></input><br/>
    
        <label>Password:</label>
         <input type="password" placeholder="Enter your password"></input><br/>
         <button type="submit" onClick={()=>navigate("/dashboard")}>Login</button>
         
        </div>
    )
}

export default Login;