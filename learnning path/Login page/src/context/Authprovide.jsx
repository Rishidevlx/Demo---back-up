import React from 'react'
import { useState } from 'react'
import AuthContext from './Authcontext';
import App from '../App';

const Authprovide = ({children}) => {

    const [user , setUser] = useState(null);

  return (
   <AuthContext.Provider value={{user , setUser}}>

    {children}

   </AuthContext.Provider>
  )
}

export default Authprovide;