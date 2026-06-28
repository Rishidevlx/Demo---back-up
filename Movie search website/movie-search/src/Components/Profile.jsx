import React, { createContext, useContext } from 'react'
import Globaldata  from '../Globaldata'

const Profile = () => {

    const user = useContext(Globaldata);

  return (
    <div style={{ textAlign:"center", 
                 fontFamily:"sans-serif",
                 

     }}>

    <h1 >
    hello {user} , Welcome back ! How are you , how is your life goes ? 
    </h1>

    </div>
  )
}

export default Profile;