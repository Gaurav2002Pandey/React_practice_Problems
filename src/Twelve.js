import React,{useState} from 'react'

const Twelve = () => {
    const [name,setName]=useState("");
    const [error,setError]=useState("");

    const submit=(e)=>{
        e.preventDefault();

        if(!name){
            setError("please Enter your name");  
        }
    }

  return (
    <div>
        <h1>Form</h1>
        name:<input onChange={e=> setName(e.target.value)} /> <p>{error}</p> <br /><br />
        <button onClick={submit}>Submit </button>
        

    </div>
  )
}

export default Twelve