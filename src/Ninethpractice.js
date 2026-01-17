import React,{useState} from 'react'

const Ninethpractice = ({items}) => {
    const[remove,setRemove]=useState(items)

    const deleteItem=(item)=>{
         setRemove(remove.filter(i => i !==item))
    }
  return (
    <div>
        <ul>
            {remove.map(item=>{
               return <li key={item.id}>{item.name}
               <button onClick={()=>deleteItem(item)}>Delete</button></li>
               
            })
            }
            
        </ul>
       

    </div>
  )
}

export default Ninethpractice