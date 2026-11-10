
function Greet(){
  const abc=()=>{
    alert("Start learning");
  }
  return(
    <>
    <h1>HELLO PRIYA</h1>
    <h3>Welcome to react</h3>
    <button onClick={abc}>Click me</button>
    </>
  )
}

// function App2(){
//     return (
//       <>      
//       <Greet/>
//       <h5>Nested functions</h5>
//       </>
//     )
// }

function Eligible(){
  return <h1>You are eligible to vote</h1>
}

function NotEligible(){
  return <h1>You are not eligible to vote</h1>
}

function App2(){
  const age=35;
  if(age>18){
    return <Eligible/>
  }
  else{
    return <NotEligible/>
  }
}

function App(){
  return <Welcome name="Priya" age={35} city="Coimbatore"/>;
}
 
function Welcome({name,city}){
 return (
  <div>
 <h1> Hello, {name}</h1>
 <h3> from {city} city</h3>
 </div>
 )
}

function App3({student}){
  return(
    <>
   <h1>{student.name}</h1> 
    <h1>{student.age}</h1>
    </>
  )
}

function App4(){
  return (
    <button onClick={()=>alert("Button clicked")}>click me</button>
  )
}

function App5(){

  function Abc(name){
     alert(`Hello ${name}`)
  }
  return (
    <button onClick={()=> Abc("Priya")}>Click</button>
  )
}

function App6(){
  function Abc(e){
    console.log(e.target.value)
  }
  return (
    <input type="text" onChange={Abc}/>
  )
}

function App7(){
  function Abc(e){
    e.preventDefault();
    alert("Form Submitted");
  }
  return(
    <form onSubmit={Abc}>
      <button>Submit</button>
    </form>
  )
}

export default App7;