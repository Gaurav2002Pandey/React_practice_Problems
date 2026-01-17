import React,{useState} from 'react'

const Seventeen = () => {
     const items = ["Apple", "Banana", "Mango"];
     const [search, setSearch] = useState("");

  return (
    <div>
        <input onChange={e=>setSearch(e.target.value)} />
        <ul>
            {items.filter(i=> i.toLowerCase().includes(search.toLowerCase()))
            .map(i=> <li key={i}>{i}</li>)}
        </ul>
        
    </div>
  )
}

export default Seventeen