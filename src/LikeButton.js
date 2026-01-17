import React,{useState} from 'react'

const LikeButton = () => {
    const [liked,setLiked]=useState(false)
  return (
    <div>Like Button <hr></hr>
     <button onClick={()=> setLiked(!liked)}> {liked?"❤️ Liked" : "🤍 Like" }</button>

    </div>
  )
}

export default LikeButton