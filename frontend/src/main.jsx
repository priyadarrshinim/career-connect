import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';

const student ={
  name: "Priya", age: 35
};
 

createRoot(document.getElementById('root')).render(
  <StrictMode>
     {/* <App3 student ={student}/>  */}
     <BrowserRouter>
    <App/>
    </BrowserRouter>
    
  </StrictMode>
)
