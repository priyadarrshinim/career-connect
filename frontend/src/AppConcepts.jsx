//import {useState} from "react";
import {Suspense,lazy} from "react";
import Home from './Home';
import About from './About';
import Contact from './Contact';
import {BrowserRouter,Routes,Route,Link} from "react-router-dom"
import {useEffect} from "react";
import {createContext,useContext} from "react";
import {useRef} from "react";
import {useReducer} from "react";
import {useState,useTransition} from "react";

const UserContext= createContext();
const initialState =0;


// const Home = lazy(()=>import("./Home"));

function Appwithhook(){
    const[name,setName]=useState("");
    return(
        <form>
            <input type="text" value={name} onChange= {(e)=>setName(e.target.value)}/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <textarea value={name} onChange={(e)=>setName(e.target.value)}/>
            <h2>Hello |{name}</h2>
        </form>
    )
}

function Appwithouthook(){
    let name="Priya";
    function Abc(e){
        name=e.target.value;
        console.log(name);
    }
    return(
        <form>
            <input type="text" onChange={Abc}/>
            <h3>Hello, {name}</h3>
        </form>
    )
}

function AppSuspense(){
    function Spinner(){
        return <h3>Please wait...</h3>
    }
  return(
    // <Suspense fallback={
    //     <h2>loading.....</h2>
    // }>
    <Suspense fallback={<Spinner/>}>
    
    <Home/>
    </Suspense>
  )
}

function AppRouter(){
    return(
        <BrowserRouter>
        <nav>
            <Link to ="/">HOME</Link>&nbsp;|||&nbsp;
            <Link to ="/About">ABOUT</Link>&nbsp;|||&nbsp;
            <Link to ="/Contact">CONTACT</Link>
        </nav>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/About" element={<About/>}/>
            <Route path="/Contact" element={<Contact/>}/>
        </Routes>
        </BrowserRouter>
    )

}

function AppUseEffect(){
    useEffect(()=>{console.log("component loaded")},[]);
    return <h1>Hello react</h1>
}

function Appusestateneffect(){
    const [count,setCount]=useState(0);

    useEffect(()=>{console.log("count changed")},[count])
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>setCount(count+1)}>+</button>
        </div>
    )
}

function AppuseContext(){
    return(
        <UserContext.Provider value ="Priya">
        <Home1/>
        </UserContext.Provider>
    );

}

function Home1(){
    return <Profile/>
}

function Profile(){
    const user=useContext(UserContext);
    return <h1>Welcome,{user}</h1>
}

function AppuseRef(){
    const inputRef =useRef(null);

    function focusInput(){
        inputRef.current.focus();
    }

    return(
        <div>
            <input type="text" ref={inputRef}/>
            <button onClick={focusInput}>Focus</button>
        </div>
    )
}

function Reducer(state,action){
    switch(action){
        case "increment": return state+1;
        case "decrement": return state-1;
        case "reset": return state*0;
        default: return state;
    }
}

function Appusereducer(){
    const[count,dispatch]=useReducer(Reducer,initialState);
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>dispatch("increment")}>+</button>
            <br/>
            <button onClick={()=>dispatch("decrement")}>-</button>
            <br/>
            <button onClick={()=>dispatch("reset")}>%</button>
        </div>
    )
}

function App(){
    const[text,setText]=useState("");
    const[search,setSearch]=useState("");
    const[isPending,startTransition]=useTransition();

    function handleChange(e){
        setText(e.target.value);
        startTransition(()=>{setSearch(e.target.value)});
    
    }

    return(
        <div>
            <input type="text" value={text} onChange={handleChange} placeholder="Enter to search"/>
           {isPending && <p>Searching....</p>}
           <h3>You searched:{search}</h3>
        </div>
    )
}
export default App;