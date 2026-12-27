import React from 'react'
import { posts } from '../../data/posts'
import PostCard from '../../components/PostCard'

function Posts() {
  return (
    <div>
        <h1>posts</h1>

        <div>
            {posts.map((post)=>{
            return <PostCard key={post.id} post={post}/>;
            })}
        </div>

       
    </div>
  )
}

export default Posts