function LoginPage(children){
    return(
        <div>
        <h1>Login details</h1>
        <h2>Username:{children.username}</h2>
        <h2>Password:{children.password}</h2>
        </div>
    )
}

export default LoginPage;