import React from 'react'
import AuthContext from '../context/Authcontext'
import { useContext } from 'react'

const Profile = () => {

    const {user} = useContext(AuthContext);
  return (
    <div>
        <h1>profile page</h1>
        <p> Hello welcome back  {user?.name} , How are you ? </p>
        <p> Here is you mail : {user?.email}</p>

    </div>
  )
}

export default Profile