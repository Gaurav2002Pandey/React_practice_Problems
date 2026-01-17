import React,{useState} from 'react'

const Counterlimit = () => {
    const [count,setCount]=useState(0)
    
    const increase=()=>{
        if (count===10){
            alert ("Limit Reached")
         }else{
          setCount(count+1);
            }
        
    }

  return (
    <div><h1> Counter Limit</h1>
   <h3>{count}</h3> 

    <button onClick={increase}>Increment</button>
    

    
    </div>
  )
}

export default Counterlimit