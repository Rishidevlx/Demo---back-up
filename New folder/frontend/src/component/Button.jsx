import React, { useState } from 'react'


function Button() {

     const [count , setCount ] = useState(0)
 
 console.log();
     console.log("🚀 ~ Button ~ count:", count)
     console.log("🚀 ~ Button ~ count:", count)
     console.log("🚀 ~ Button ~ count:", count)
     console.log("🚀 ~ Button ~ count:", count)
     console.log("🚀 ~ Button ~ count:", count)
     console.log("🚀 ~ Button ~ count:", count)



    let handle = ()=>{

        setCount(count+1);
        
    }

  return (

    <div>

        <h1>Count : {count} </h1>
        <button onClick={handle}> Click me </button>
    </div>

  )
}

export default Button