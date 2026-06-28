import React, { useEffect, useRef, useState } from 'react'

function Previous() {

    const [count , setCount] = useState(0);

    const previous = useRef();

    useEffect(()=>{
        previous.current = count
    },[count])

  return (

    <div>
        <h1>Current value : {count} </h1>
        <h1>Previous value : {previous.current}</h1>

        <button  onClick={()=>{setCount(count+1)}}>increase</button>
    </div>
  )
}

export default Previous