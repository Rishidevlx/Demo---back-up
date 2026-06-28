import { useEffect, useState } from "react"
import Button from "./component/Button"

function App() {

  const [color,setColor]= useState("red");

  let handle = ()=>{
    setColor("blue")
  }

useEffect(()=>{

console.log("I am useEffect")

  }, [])

  return (

    <div>
      
    <h1>{color}</h1>

    <button onClick={handle}> Change</button>
      

    </div>

  )
}

export default App
