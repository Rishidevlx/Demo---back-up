import { useState, useEffect, useRef, useReducer } from "react";
import Authprovide from "../../context/Authprovide";
import { useContext } from "react";
import AuthContext from "../../context/Authcontext";
import { useNavigate } from "react-router-dom";
import Signuppage from "../../pages/Signuppage";



const Login = () => {
    
    const {setUser} = useContext(AuthContext);

    const Navigate = useNavigate();
    // useEffect(()=>{
    //     console.log("Rendering: ", email , password);
    // },[email,password])
    
    // useState

        // const [email,setEmail] = useState("");
        // const [password,setPassword] = useState("");
        // const [name , setName] = useState("");


    // useReducer

    const initialState = {
        name: "",
        email: "",
        password: "",
        error: ""

    };

    function Reducer(state,action){
        
    }




        

        // retrive the saved data 
        // useEffect(()=>{
    
        //    const SavedEmail = localStorage.getItem("email");
    
        //    const SavedPassword = localStorage.getItem("password");
    
        //    if(SavedEmail){
        //     setEmail(SavedEmail);
            
        //    }
        //    if(SavedPassword){
        //     setPassword(SavedPassword);
        //    }
    
        // },[]);

    // Local Save Email        

    //     useEffect(()=>{
    //    if(email){

    //        localStorage.setItem("email", email);
    //    }
    //     },[email]);

    // // local save password

    //     useEffect(()=>{
    //     if(password){

    //         localStorage.setItem("password", password);
    //     }
    //     },[password]);

        // Auto focus input field

        // const emailField = useRef(null);

        // useEffect(()=>{
        //     emailField.current.focus();
        //     console.log("Text box field focus")
        // },[])

        // perious mail 

        // const previousMail = useRef("");

        // useEffect(()=>{
        //     console.log("previous mail is :", previousMail.current);
        //     console.log("Current mail :" , email);
            
        //     previousMail.current = email
        // },[email]);
        
    // Form validator 

        function handleLogin() {

        if (!email || !password) {
            alert("Please enter the email and password");
        }
        else {
            Navigate('/Profile');

            setUser({
                name,
                email
            })
        }
    }
    function singupnav(){
        Navigate('/Signup');
    }

  return (
    <div>
        <h1> Login System </h1>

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

        <button onClick={handleLogin}> Login</button>

        <button onClick={singupnav}> Sign up </button>

    </div>
  )
}

export default Login;