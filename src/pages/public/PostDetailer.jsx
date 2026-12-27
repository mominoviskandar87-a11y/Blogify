import React from 'react'


import { useParams } from 'react-router-dom'
import { posts } from '../../data/posts';

function PostDetailer() {

    let {id}=useParams();
    let findItem=posts.find(post=>post.id==id)
    console.log(findItem);
    
  return (
    <div>
        <h1>post detailer </h1>
        <p>{findItem.title}</p>

    </div>
  )
}

export default PostDetailer