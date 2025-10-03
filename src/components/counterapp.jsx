import React, { useState } from 'react'

const counterapp = () => {
    const[count,setcount]=useState(0);
    
  return (
    <>
    <p>count:{count}</p>
    <button on onClick={()=>setcount(count+1)}>increase</button>
    </>
    
  )
}

export default counterapp