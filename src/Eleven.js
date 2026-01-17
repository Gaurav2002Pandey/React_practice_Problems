import React,{useState} from 'react'

const Eleven = () => {
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault();
        alert(name);

    }
  return (
    <div>
        <h1>Simple form</h1>
        <form onSubmit={handleSubmit}>
        Name:<input onChange={e=>setName(e.target.value)} /><br/><br/>
        Email:<input onChange={e=>setEmail(e.target.value)} /> <br/><br/>
         <button>Submit</button>
        </form>
    </div>
  )
}

export default Eleven