import {useState} from "react";
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import RegisterPage from './RegisterPage';
import LoginPage from './LoginPage';
import RegistrationDetails from './RegistrationDetails';

 


function App(){
    
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const [fullname,setFullname]=useState("");
    const [dateofbirth,setdateofbirth]=useState("");
    const [phonenumber,setphonenumber]=useState("");
    const [email,setemail]=useState("");
    const[rpassword,setrPassword]=useState("");
    const [confirmpassword,setconfirmpassword]=useState("");
    const[gender,setgender]=useState("");

    return (
        <div>                                                                                                                                                                                                                                                                                                                                                           
            <h1>Login Page</h1>
            <input type="text" value={username} placeholder="username" onChange={(e)=>setUsername(e.target.value)}/><br/>
            <input type="password" value={password} placeholder="password" onChange={(e)=>setPassword(e.target.value)}/><br/>
          

           {/* <form onSubmit={LoginPage }>
           <button>Login</button>
           </form> */}
                                                                                                                                                                                                 
            <BrowserRouter>
              <nav>
                <Link to="/Login">LogIn</Link><br/>
                <Link to ="/Register">Don't have an account</Link>
            
                
            </nav>
            <Routes>
           <Route path="/Register" element={<RegisterPage fullname={fullname} setFullname={setFullname}
           dateofbirth={dateofbirth} setdateofbirth={setdateofbirth} phonenumber={phonenumber} setphonenumber={setphonenumber} email={email} setemail={setemail}
           rpassword={rpassword} setrPassword={setrPassword} confirmpassword={confirmpassword} setconfirmpassword={setconfirmpassword}/>}/>
           <Route path="/Login" element={<LoginPage username={username} password={password} gender={"gender"} setgender={setgender}/>}/>
           <Route path="/RegistrationDetails" element={<RegistrationDetails fullname={fullname} setFullname={setFullname}
           dateofbirth={dateofbirth} setdateofbirth={setdateofbirth} phonenumber={phonenumber} setphonenumber={setphonenumber} email={email} setemail={setemail}
           rpassword={rpassword} setrPassword={setrPassword} confirmpassword={confirmpassword} setconfirmpassword={setconfirmpassword}/>}/>
           </Routes>
           </BrowserRouter>

        </div>
    )
}




export default App;
