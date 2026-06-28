import React, { useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'



function Login() {

    const navigate  = useNavigate();

    var handle = ()=>{
        alert("Success");
        navigate("/home");
    }



  return (

    <div style={{
        height: "300px",
        width: "300px",
        border: "1px solid black",
        textAlign: "center",
        margin: "auto",
        marginTop: "200px"
        
        
    }}>

        <h1 style={{fontSize: "larger", fontWeight:"500"}}>Register Form</h1> <br />
        <input type="text"
        placeholder='Enter name'
        style={{border: "1px solid black", padding: "5px"}}
        /> <br /> <br />

        <input type="email"
        placeholder='Enter Email '
        style={{border: "1px solid black" , padding: "5px"}}
        /> <br /><br />

        <input type="password"
        placeholder='Enter password'
        style={{border: "1px solid black", padding: "5px"}}
        /> <br /><br /> 

        <button onClick={handle}>Register</button>

    </div>
  )
}

export default Login