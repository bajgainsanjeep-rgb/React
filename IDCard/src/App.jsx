import React, { useState } from 'react'
const App = () => {
const [Employee,setEmployee]=useState({
  name:'',
  email:'',
  phone:'',
  photo:''
})

const handlechange=(e)=>{
setEmployee({
...Employee,
[e.target.name]:e.target.value

})  
}

const handleimage=(e)=>{
const file=e.target.files[0];
if(file){
  setEmployee({
    ...Employee,
    photo:URL.createObjectURL(file)
  })
}
}

const DownloadIdCard=()=>{
  window.print();
}

  return (
    <>
    <div className="container">
      <h1>ID Card</h1>
<div className="form-box">
  <input type="text" name='name' onChange={handlechange} placeholder='Name' />
  <input type="email" name='email' onChange={handlechange} placeholder='Email' />
  <input type="text" name='phone' onChange={handlechange} placeholder='Phone' />
  <input type="file" accept='image/' onChange={handleimage}  />
  <button onClick={DownloadIdCard}>Download ID card</button>
</div>

    </div>
    
    
    
    </>
  )
}

export default App