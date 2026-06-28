import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import About from "./pages/About"
import Shop from "./pages/Shop"
import Contact from "./pages/Contact"
import Login from './pages/Login'
import Mainlayout from './layout/Mainlayout'

function App() {
  return (

    <Routes>

      <Route path='/' element={<Login />} />

      <Route element={<Mainlayout/>} >
      
      <Route path='/home' element={ <Home /> }/>
      <Route path='/about' element={ <About /> }/>
      <Route path='/shop' element={ <Shop /> }/>
      <Route path='/contact' element={ <Contact /> }/>

      </Route>

    </Routes>
  )
}

export default App
