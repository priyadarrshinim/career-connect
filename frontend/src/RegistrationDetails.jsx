function RegistrationDetails(props){

    return(
        <div>
        <h3>Fullname:{props.fullname}</h3>
        <h3>DOB:{props.dateofbirth}</h3>
        <h3>Phone Number:{props.phonenumber}</h3>
        <h3>Email ID:{props.email}</h3>
        <h3>Password:{props.password}</h3>
        <h3>Confirm password:{props.confirmpassword}</h3>
        <h3>Gender:{props.gender}</h3> 
        </div>
    )   
}

export default RegistrationDetails;