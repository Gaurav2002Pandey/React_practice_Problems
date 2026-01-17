import React ,{useState} from 'react'

const Secondpractice = () => {
    const [count,setCount]=useState(0)
  return (
    <div>
        <h1>{count}</h1>
       <hr />
       <button onClick={() =>setCount(count+1)}> Increment </button>
       <button onClick={() =>setCount(count-1)}> Decrement </button>
       <button onClick={()=>setCount(0)}>RESET</button>
      
    </div>
  )
}

export default Secondpractice;