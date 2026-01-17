import React,{useState} from 'react'

const Fifteen = () => {
    const [show,setShow]=useState(false);
  return (
    <div>
        <input type={show?"text":"password"} />
        <button onClick={()=> setShow(!show)}>Toggle</button>
        

    </div>
  )
}

export default Fifteen