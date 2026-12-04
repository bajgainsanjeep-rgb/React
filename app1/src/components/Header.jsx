import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
    <>  
       
    <div className="menu">
      <div className="logo">logo</div>
      <ul>
        <li><Link to='/' className='link'>Home</Link> </li>
        <li><Link to='/about' className='link'>About</Link></li>
        <li><Link to='/contact' className='link'>Contact</Link></li>
      </ul>
     
    </div>
    
    
    
    
    
    
    </>
  )
}

export default Header