import React, { useEffect, useState } from 'react'

function Count() {

  const [start, setStart] = useState(0);

  console.log(start)

  useEffect(()=>{

    console.log("Rendering")

  } , [start] )


  

  return (

    <div>
      <h1>Count : {start} </h1>
      <button onClick={()=>{setStart(start+1)}}>Click</button>
    </div>
  )
}

export default Count