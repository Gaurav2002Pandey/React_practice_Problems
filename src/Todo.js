import React ,{useState} from 'react'

const Todo = () => {
    const [task,setTask]=useState("")
    const [list,setList]=useState([])

  return (
    <div>
        <h1>Todo app</h1>
        Task Name:<input  onChange={(e) => setTask(e.target.value)} /><hr/>
        <button onClick={()=> setList([...list,task]) }>Add Task</button><hr/>
         <ul>
            {
            list.map((t,i)=>(
                <li key={i}>{t}</li>
            ))
            
            }
         </ul>

    </div>
  )
}

export default Todo