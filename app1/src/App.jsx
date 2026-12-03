import React from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import './App.css' 

function App() {
  let a = 5;
  let b = 6;
  let c = a + b;
  return <>
  <Header/>
    
    <h1>hii</h1>
    <h2>add: {c}</h2>
  <Footer/>
    
    </>
}
export default App