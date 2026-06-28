import React, { useEffect, useState } from 'react'

function Inputfield() {

  const [query, setQuery] = useState("");

  useEffect(() => {
    console.log("Searching:", query);
  }, [query]);


  return (
    <div> 
       <input type="text"
       placeholder='searching...' 
       onChange={(e)=>{setQuery(e.target.value)}}/>
    </div>
  )
}

export default Inputfield