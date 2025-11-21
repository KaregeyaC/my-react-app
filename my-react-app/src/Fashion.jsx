import React from 'react'
import { useEffect, useState } from 'react'

import ClipLoader from "react-spinners/ClipLoader";

const Fashion = () => {
  const [fashions, setFashions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setFashions(data);
      } catch (error) {
        console.log("Error fetching:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchdata();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <ClipLoader size={60} color="#1E40AF" />  
      </div>
    );
  }

  return (
    <div className='grid grid-cols-4 gap-5 px-10 py-10 bg-green-400 text-black'>
      {fashions.map(fashion => (
        <div key={fashion.id}>
          <img src={fashion.image} alt="image" className="h-40 w-40 object-contain" />
          <p>{fashion.title}</p>
          <p>{fashion.price} Rwf</p>
        </div>
      ))}
    </div>
  );
};

export default Fashion;


