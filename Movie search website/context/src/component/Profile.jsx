import React, { useContext, useEffect } from 'react'
import Userdata from '../component/Userdata'

const Profile = () => {

    const {name , setName} = useContext(Userdata)

   const changeName = ()=>{
    setName("Dummy");
    }

  return (

    <div
    style={{margin:"auto",
            textAlign:"center"  
    }}
    >
        <h1>Hello {name} , How are you </h1>

        <button 
        
        onClick={changeName}
        
        >
            Change name into eruma
        </button>
    </div>

  )
}

export default Profile