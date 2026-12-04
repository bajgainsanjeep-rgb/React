import React from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import './App.css' 
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import MyButton from "./components/MyButton"
function App() {
 let Name="Ram"
  return <>
  
 
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        </Routes>
    </Router>
 <MyButton XYZ={Name}/>
    
  
    
    </>
}
export default App