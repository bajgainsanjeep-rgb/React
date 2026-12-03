import React from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import './App.css' 
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"

function App() {
  let a = 5;
  let b = 6;
  let c = a + b;
  return <>
  <Header/>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/' element={<About/>}/>
        </Routes>
    </Router>
    
  <Footer/>
    
    </>
}
export default App