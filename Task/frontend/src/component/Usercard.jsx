import React from 'react'

function Usercard({name, role}) {
  return (


    <div style={{
        width: "250px",
       height: "300px",
       border: "1px solid black",
       textAlign: "center"
    }}>
        
        <h1>Name is : {name}</h1>
        <h2>Role is : {role}</h2>
    </div>
         
  )
}

export default Usercard