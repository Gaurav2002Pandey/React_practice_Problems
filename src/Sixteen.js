import React,{useState} from 'react'

const Sixteen = () => {
    const [dark,setDark]=useState(false);
  return (
    <div style={{background: dark?"black" :"white",color: dark?"white" :"black"}} >
    <h1>Theme Switcher</h1>
    <button onClick={()=>setDark(!dark)}> Switch Theme</button>

    </div>
    
  )
}

export default Sixteen