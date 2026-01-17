import React from 'react'

const Eightthpractice = ({items}) => {
  return (
    <div>
        <ul>
            {items.map((item,index)=>{
              return  <li  key={index}>{item}</li>
            })}
        </ul>
    </div>
  )
}

export default Eightthpractice