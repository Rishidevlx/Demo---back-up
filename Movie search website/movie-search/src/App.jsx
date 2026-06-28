import React from 'react'
import {useState, useEffect, useRef} from 'react'
import './App.css'
import Moviecard from './Components/Moviecard';
import Globaldata from './Globaldata'
import Profile from './Components/Profile';

const App = () => {

  const user = "Rishi";
  
 


// const [message, setMessage] = useState("Loading...")

// useEffect(()=>{

// setTimeout(()=>{
//   setMessage("Welcome to muthurasu marriage")
// },3000)
// },[])


  const[search,setSearch]= useState("");

  // useEffect(()=>{ 

  //   if(search !== ""){
      
    
  //   }
  // }, [search] )


  // Btn func
//  const searchmovie = ()=>{
  
//  }

  const inputfocus = useRef();

  // useEffect(()=>{

  //   inputfocus.current.focus();
  
  // },[])

  const focusclick = ()=>{

    inputfocus.current.value="";
    inputfocus.current.focus();
    console.log("Cleared!")

  }

  const movies = [{
    title:"leo",
    hero:"vijay",
    rating:"9.4"
  },
  
  {
    title:"mankatha",
    hero:"Ajith",
    rating:"5"
  }]


  return (
    
    <div>


       <Globaldata.Provider value = {user}>

      <Profile />

       </Globaldata.Provider>


      <h1>

        {search || "Cinema Seen"}
      </h1>
      <h1 id="apptitle">Cinema Seen</h1>
      <div className='container'>


        <input type="text"
        className='inp-box'
        value = {search}
        onChange={(e)=>setSearch(e.target.value)}
        ref={inputfocus}
        />

        
        <button className='Search-btn'
         onClick={()=>{
          console.log(`you searched move is ${search} `)
        }}
         >
          Search
          </button>

        <button className='Search-btn' style={{marginLeft:"10px"}} onClick={focusclick}>Clear</button>

       
      </div>
       
        {
          movies.filter((movie)=>movie.title.toLowerCase().includes(search.toLowerCase()))
          
          
          .map((movie, index)=>(
            <div key={index} style={{

              backgroundColor: "#cf3737",
              color: "white",
              padding: "20px",
              marginTop: "20px",
              borderRadius: "10px",
              width:"200px",
              height:"400px",
            }}
            >
              
              <Moviecard 
              
              // title = {movie.title}
              // hero = {movie.hero}
              // rating = {movie.rating}
              // isHit = {true}
              {...movie}

              />

              
           
            </div>

          )
          )
        }

       {/* <Moviecard 
       
       title = "leo"
       hero = "vijay"
       rating = "8.4"

       /> */}

        
       

    </div>
  )
};
   
export default App;