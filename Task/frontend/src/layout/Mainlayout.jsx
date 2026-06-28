import React from 'react'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import { Outlet } from 'react-router-dom'


function Mainlayout() {
    console.log("Rendering mainLayout")
  return (
    
    <div>
        <Navbar />

   
            <Outlet />


        <Footer />
    </div>
  )
}

export default Mainlayout