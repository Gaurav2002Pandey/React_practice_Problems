import React,{useState} from 'react'

const Thirdpractice = () => {
   const [show,setShow] = useState(true)
  return (
    <div>
       <h1>Toggle Text</h1>
       <button onClick={()=>setShow(!show)}>{show?"Hide":"Show"}</button>
       {show && <h3>Hello React</h3>}
    </div>
  )
}

export default Thirdpractice;