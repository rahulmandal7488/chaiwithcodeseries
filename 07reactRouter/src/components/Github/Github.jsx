// import React, { useEffect, useState } from 'react'
import { useLoaderData } from "react-router-dom"

function Github() {
    const data = useLoaderData();
    // const [data, setData] = useState([]);
    // useEffect(() => {
    //     fetch('https://api.github.com/users/rahulmandal7488').then(response => response.json()).then(data => {
    //     console.log(data);
    //     setData(data); 
    //   })
    //   .catch(error => console.error('Error fetching GitHub data:', error));

    // }, [])
  return (
    <div className='text-center m-4 bg-gray-800 text-white p-4 text-3xl'>Github Flowers:{data.followers} 

    <img src={data.avatar_url} alt="" width={300} />
    
    </div>
    
    
  )
}

export default Github


export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/rahulmandal7488')
    return response.json();
}