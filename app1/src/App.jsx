import React from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import './App.css' 
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import MyButton from "./components/MyButton"
import {useState, useEffect} from "react"
function App() {

 const click1=()=>{
  alert("click")
 }
 const click2=()=>{
  alert("click me man")
 }
 let [Count,setCount]=useState(0)
 let [Data,setData]=useState([]);
 const handleclick=()=>{
  setCount(Count+1);
  console.log(Count);
 }

const getdata=async()=>{
    const res= await fetch("https://jsonplaceholder.typicode.com/users")
    const data1=await res.json();
    console.log(data1);
    setData(data1)
    
}
useEffect(()=>{
  getdata()
},[Count])



return( <>
  
 
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        </Routes>
    </Router>
 <MyButton text="click" dosomething={click1}/>
 <MyButton text="click me man" dosomething={click2}/>
 <h1>Count:- {Count}</h1>
 <button onClick={handleclick}>+</button>
    
  
    
    </>)
}
export default App