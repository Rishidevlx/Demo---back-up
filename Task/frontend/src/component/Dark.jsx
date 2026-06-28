import React from 'react'
import { useState } from 'react'

const Dark = () => {
  
    const [dark , setDark] = useState(false)

    let modehandle = ()=>{

        setDark(!dark);
        
    }
  return (

    <div>

        <h1 style={{backgroundColor : dark ? "black" : " white",
                    color: dark ? "white" : "black"
         }}>
            
        Hello
        
        </h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi, optio.</p>
        <button onClick={modehandle}> {dark ? "darkmode" : "lightmode"}</button>
    </div>
  )
}

export default Dark