import React, { useEffect,useState } from 'react'

const UseEffect = () => {
  const [ posts ,SetPosts] = useState([])
    useEffect(() => {
      const fetchdata = async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await response.json()
        SetPosts(data)
        console.log(data)
      }

      fetchdata();
    }, [])

  return (
   <div>
    {posts.map(post =>(
      <div key={post.id}>
        <p>{post.title}</p>
        </div>
    ))}
    </div>
  )
}

export default UseEffect

