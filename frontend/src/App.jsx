
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Job from "./pages/Job";
import FindJob from "./pages/FindJob";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/Home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/Job" element={<Job/>}/>
                <Route path="/FindJob" element={<FindJob/>}/>
            </Routes>
        </>
    );
}

export default App;
