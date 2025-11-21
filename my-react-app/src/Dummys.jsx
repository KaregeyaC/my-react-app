import React, { useEffect, useState } from 'react'


const Dummys = () =>{
    const [dummys, setDummys] = useState([]);

    useEffect(() => {
        const fetchdata = async () => {
        
                const response = await fetch("https://dummyjson.com/users");
                const data = await response.json();
                setDummys(data.users); // <-- API returns data.users
                console.log(data);
             (error)
                console.log();
             
        };
        fetchdata();
    }, []);

 {
 }
    return (
        <div className='grid grid-cols-4 gap-5 bg-blue-500'>
            {dummys.map(dummy => (
                <div key={dummy.id}>
                    <h1>{dummy.firstName}</h1>
                    <h1>{dummy.lastName}</h1>
                    <p>{dummy.email}</p>
                </div>
            ))}
        </div>
    )
}

export default Dummys;
