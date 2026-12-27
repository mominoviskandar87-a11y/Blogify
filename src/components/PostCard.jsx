import React from 'react'
import { Link } from 'react-router-dom';


function PostCard({post}) {

    console.log(post);
    
  return (
    <div>
        <h2>{post.title}</h2>
        <p>{post.likes}</p>

        <Link to={`/post/${post.id}`}>read more</Link>
    </div>
  )
}

export default PostCard