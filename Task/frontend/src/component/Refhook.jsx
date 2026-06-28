import React, { useEffect, useRef  } from 'react'


function Refhook() {

    const element = useRef()

    useEffect(()=>{
        element.current.focus();
    },[])
    

  return (

    <div> 
    
    <h1>Input :</h1>
    <input type="text"
     placeholder='Enter a text'
     ref={element}
     style={{border: "1px solid black"}}

    />
    </div>
  )
}

export default Refhook