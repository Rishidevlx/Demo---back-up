import React from 'react'

const Moviecard = ({title,hero,rating,isHit}) => {
  return (
    <div>

        <h1>{title}</h1>
        <h2>{hero}</h2>
        <p>{rating}</p>

        {
            isHit ? <p> Superhit 🔥</p> : <p> Average </p>
        }

    </div>
  )
}

export default Moviecard;
