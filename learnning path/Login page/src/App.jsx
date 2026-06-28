import Loginpage from "./pages/Loginpage";
import React from "react";
import Profile from "./pages/Profile";
import {BrowserRouter , Routes , Route} from 'react-router-dom';
import Signuppage from "./pages/Signuppage";


function App(){

return(
 
  

  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Loginpage/>}/>
    <Route path="/Profile" element = {<Profile/>} />
    <Route path="/Signup" element = { <Signuppage/> } />
  </Routes>
  </BrowserRouter>



 )
}

export default App;