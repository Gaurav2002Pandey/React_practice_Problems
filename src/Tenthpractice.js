import React,{useState} from 'react'

const Tenthpractice = () => {
    const [input ,setInput]=useState("");
  return (
    <div>
        <h1>Forms</h1>
        <input onChange={e=> setInput(e.target.value)}/>
        <p>{input}</p>
    </div>
  )
}

export default Tenthpractice