import React from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import './App.css' 
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import MyButton from "./components/MyButton"
import {useState, useEffect, useRef} from "react"
import MyMemo from "./pages/MyMemo"
import axios from "axios"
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


  let inputRef= useRef();
  const clickhandle=()=>{
    console.log("clicked");
  
  console.log(inputRef.current);
  console.log("clicked");
inputRef.current.style.background="red";
  }

const [Todos,setTodos]= useState([])
const fetchtodo= async()=>{
try{
  const res = await fetch("https://jsonplaceholder.typicode.com/todos")
  const data5 =  await res.json();
  console.log(data5) 
  setTodos(data5)
  
} catch(err){
  console.log(err);
}
}
useEffect(()=>{
  fetchtodo();
},[])

const [product,setProduct]=useState([])

const fetchproduct= async()=>{
const res1=await axios.get("https://fakestoreapi.com/products")
console.log(res1)  
setProduct(res1.data)
}
useEffect(()=>{
  fetchproduct();
},[])

return( <>
  
 
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/mymemo' element={< MyMemo/>}/>
        </Routes>
    </Router>
 <MyButton text="click" dosomething={click1}/>
 <MyButton text="click me man" dosomething={click2}/>
 <h1>Count:- {Count}</h1>
  <input type="text" placeholder="enter some text " ref={inputRef} />
 <button onClick={clickhandle}>clickinput</button>
 <button onClick={handleclick}>+</button>
 <table>
<thead>

<tr>

  <th>id</th>
  <th>title</th>
  <th>completed</th>
</tr>

</thead>
  
  <tbody>
    {
      Todos.map((t)=>(
        <tr key={t.id}>
          <td>{t.id}</td>
          <td>{t.title}</td>
          <td>{t.completed ? "true" : "false "}</td>
          
          </tr>

      ))
    }
  </tbody>


 </table>
 <div className="container">

{
  product.map((data)=>{
   return(  <div className="card" key={data.id}>
<img src={data.image} alt="" />
<div className="card-body">
  <h1>{data.title}</h1>
  <p>{data.description}</p>
  <h3>${data.price}</h3>
  <button>buy now</button>
</div>


 </div>)

})
}
</div>
    
  
    
    </>)
}
export default App