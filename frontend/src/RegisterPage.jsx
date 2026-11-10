import { useState } from "react";
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";

function RegisterPage(props){

   

    return (
        <div>
        <h2>Enter the details below to register</h2>
        <label>Fullname</label>
        <input type="text" value={props.fullname} placeholder="fullname" onChange={(e)=>props.setFullname(e.target.value)}/>
         <br/>
         <label>Date of Birth</label>
        <input type="text" value={props.dateofbirth} placeholder="dateofbirth" onChange={(e)=>props.setdateofbirth(e.target.value)}/>
         <br/>
         <label>Phone number</label>
        <input type="number" value={props.phonenumber} placeholder="phonenumber" onChange={(e)=>props.setphonenumber(e.target.value)}/>
        <br/>
         <label>Email ID</label>
        <input type="text" value={props.email} placeholder="email" onChange={(e)=>props.setemail(e.target.value)}/>
         <br/>
         <label>Password</label>
        <input type="text" value={props.rpassword} placeholder="password" onChange={(e)=>props.setrPassword(e.target.value)}/>
         <br/>
         <label>Confirm Password</label>
        <input type="text" value={props.confirmpassword} placeholder="confirmpassword" onChange={(e)=>props.setconfirmpassword(e.target.value)}/>
         <br/>
         <label>Gender</label>
         <input type="radio" name="gender" value="Male" onChange={(e)=>props.setgender(e.target.value)}/>
         <label>Male</label>
         <input type="radio" name="gender" value="Female" onChange={(e)=>props.setgender(e.target.value)}/>
         <label>Female</label>
        <br/>

       {/* <button onSubmit={RegistrationDetails}>Register</button> */}
         <nav>
             <Link to ="/RegistrationDetails">Register</Link>
             </nav>
         
        </div>
    )
}


export default RegisterPage;