import React from 'react'
import { useState } from 'react';
import AuthContext from '../context/Authcontext';
import { useContext } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const Signuppage = () => {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [name , setName] = useState("");

    const {setUser} = useContext(AuthContext);

    const Navigate = useNavigate();

    
    
    function handleSingup(){

        if(email === "" || password === ""){
            alert(" Please fill email and password");
        }

        else{

            Navigate('/Profile');
            setUser({
                email,
                name
            })
        }

    }

  return (

    <div>
       <h1> Sign up here </h1>

        <input type="text" 
        placeholder="Enter your name "
        value = {name}
        onChange={(e)=>{setName(e.target.value)}}/> <br />

        <input type="text"
        placeholder='Enter a Email'
    
        value={email}
        onChange={(e)=>{setEmail(e.target.value)}}
        />

        <br />

        <input type="text"
        placeholder='Enter a Password'


        value={password}
        onChange={(e)=>{setPassword(e.target.value)}}
        />

        <br />


        <button onClick={handleSingup}> Sign up </button>
    </div>

  )
}

export default Signuppage;