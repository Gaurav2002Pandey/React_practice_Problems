import React,{useState} from 'react'

const Fourthpractice = () => {
    const isLogged=true;
    const text="react";
    const [lext, setLext]=useState("Hello");
    const [num, setNum] = useState(0);
    const [name,setName]=useState("")
  return (
    <div>
        <img src="https://sl.bing.net/h3BZIstUhEG" alt="flower"/>
        <p>Learning React Step by Step</p>
        <h3>{new Date().getFullYear()}</h3>
        <h1>Hello</h1>
        <p>React is <br /> easy</p>
        <button>Click</button>
        <br />{5+2}
        <h3>{isLogged && "Welcome User"}</h3>
        <h2>{text.toUpperCase()}</h2>

        <h2>{text.length}</h2>
        <h2>{25*4}</h2>
        <h3>{lext}</h3>
        <button onClick={()=> setLext("Welcome")}> Change</button>
        <button onClick={() => setNum(num + 5)}>{num} </button>

        <input  onChange={e => setName(e.target.value)} />
        <h1>{name}</h1>

        

                
    </div>
  )
}

export default Fourthpractice;