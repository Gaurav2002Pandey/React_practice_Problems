import React,{useState,useEffect} from 'react'

const Thirteen = () => {
    const [count,setCount]=useState(0)
    useEffect(()=>{
        document.title=count;
    },[count])
  return (
    <div>
        <h1>useEffect</h1>

        <button onClick={()=>setCount(count+1)}>+</button>


    </div>
  )
}

export default Thirteen