import React from 'react'

const Seventhpractice = ({name,age,city}) => {
  return (
    <div>
      <h1>Profile Card</h1>
      <div className="profile-card">
        <h3>{name}</h3>
        <p>{age}</p>
        <p>{city}</p>
      </div>

    </div>
  )
}

export default Seventhpractice