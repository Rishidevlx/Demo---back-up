import React from 'react'

function Prop2({name , role}) {
  
  return (

    <div style={{
      width: "250px",
      height: "350px",
      border: "1px solid black",
      textAlign:"center",
      marginTop: "50px"
    }}>
      <h1 >My name is : {name} </h1>
      <h2>My age is : {role}</h2>
      <button>Click</button>
    </div>
  )
}

export default Prop2