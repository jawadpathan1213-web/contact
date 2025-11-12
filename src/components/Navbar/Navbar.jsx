import React, { useState } from 'react'
import './Navbar.css'


const Navbar = () => {
  const [menu, setMenu] = useState(false)

  return (
   <nav className='nav flex justify-between  '>
    <img src="/logo.png" alt="" />
    <ul className="links flex text-xl">
        <li>HOME</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
    </ul>
    <div className="for-mobile">
      <div className="menu"> 
        <i onClick={()=> setMenu(!menu)} class="fa-solid fa-bars text-xl"></i></div>
    { menu &&
    (<ul className="mobile-links">
        <li>HOME</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
    </ul>)}
       
    </div>

   </nav>
  )
}

export default Navbar
