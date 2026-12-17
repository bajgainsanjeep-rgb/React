import React, { useState } from 'react'
const App = () => {
  const [Employee, setEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    photo: ''
  })

  const handlechange = (e) => {
    setEmployee({
      ...Employee,
      [e.target.name]: e.target.value

    })
  }

  const handleimage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEmployee({
        ...Employee,
        photo: URL.createObjectURL(file)
      })
    }
  }

  const DownloadIdCard = () => {
    window.print();
  }

  return (
    <>
      <blockquote>

      <div className="container">
        <h1>ID Card</h1>
        <div className="form-box">
          <input type="text" name='name' onChange={handlechange} placeholder='Name' />
          <input type="email" name='email' onChange={handlechange} placeholder='Email' />
          <input type="text" name='phone' onChange={handlechange} placeholder='Phone' />
          <input type="file" accept='image/' onChange={handleimage} />
          <button onClick={DownloadIdCard}>Download ID card</button>
        </div>

      </div>




      <div className="idcard">
        <div className="company">

          <img src="https://cdn.britannica.com/34/235834-050-C5843610/two-different-breeds-of-cats-side-by-side-outdoors-in-the-garden.jpg" alt="imagecomp" width="200px" />
          <p>new baneshwor,ktm</p>

          {
            Employee.photo ? (
              <img src={Employee.photo} alt="employee photo" width="200px" />
            ) : (<div>photo</div>)
          }
          <div>

            <h2>{Employee.name || "Employee name"}</h2>
            <h2>Email:{Employee.email || "_____"}</h2>
            <h2>Phone:{Employee.phone || "_____"}</h2>
          </div>




        </div>
        <footer>
          www.cyclefancy.com
        </footer>


      </div>


          </blockquote>


    </>
  )
}

export default App