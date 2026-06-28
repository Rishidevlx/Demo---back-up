import React, { useEffect, useState } from 'react'

function Search() {

    const [search , setSearch] = useState("") 


    useEffect(()=>{
        console.log("Searching" , search)
    }, [search])

 
  return (

    <div>
        <input type="text" 
        placeholder='Searching'
        style={{border: "1px solid black"}}


        value={search}


        onChange={(e)=>{ setSearch(e.target.value)}}

        />
    </div>
  )
}

export default Search