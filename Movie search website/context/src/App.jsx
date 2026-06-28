import React from 'react'
import Userdata from './component/Userdata'
import Profile from './component/Profile'
import { useState } from 'react'

const App = () => {

    const[name , setName] = useState("Rishi")


  return (

   <Userdata.Provider value = {{name , setName}}>

    <Profile />

   </Userdata.Provider>
  )
}

export default App