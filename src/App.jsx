 import React from 'react'
 import Navbar from './components/Navbar'
 import HelpPage from "./pages/HelpPage";
 import {Routes ,Route} from 'react-router-dom'
 import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ScanPage from "./pages/ScanPage";
import Dashboard from "./pages/Dashboard";

 
 export default function App() {
   return (
     <div>
        <Navbar />
       <Routes>
        <Route path="/help" element={<HelpPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/facescan" element={<ScanPage />}  /> 
        <Route path="/dashboard" element={<Dashboard />} />   
       </Routes>
        
     </div>
   )
 }
 