import React from 'react'
import { Link } from 'react-router-dom'
import { CiShoppingCart } from "react-icons/ci";

const Navbar = () => {
  return (

  <nav className='flex justify-between items-center px-50 py-4 shadow-md'>

  {/* left section  */}

    <div>
        <h1 className="text-2xl font-bold text-blue-600">Aro Dress shop</h1>
    </div>

    {/* Middle section  */}

    <ul className='flex  gap-8 font-medium'>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/shop'>Shop</Link></li>
        <li><Link to='/contact'>Contact us</Link></li>
    </ul>

    {/* Right section  */}

    <div className='flex gap-9'>
        <CiShoppingCart  size={22} className='my-2 hover:text-blue-400'/>

        <button className='bg-blue-400 py-2 px-5 rounded-2xl cursor-pointer hover:bg-blue-600 transition duration-300' >Login</button>
    </div>

  </nav>
  )
}

export default Navbar