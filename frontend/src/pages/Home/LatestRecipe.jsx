import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import Card from '../../components/card';
import axios from 'axios'
import { Link } from 'react-router-dom';
const LatestRecipe = () => {
    const [items,setItems]=useState([]);
    useEffect(()=>{
        const getLatestItems = async ()=>{
            const Response=await axios.get('http://localhost:5000/api/all-items');
            setItems(Response.data);
        }
            getLatestItems()
    },[])
    
  return (
    <div className='px-5 xl:px-10 py-16'>
    <h2 className='text-3xl font-semibold text-secondary sm:text-5xl sm:leading-relaxed'>Latest Recipies</h2>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
    {
        items.length > 0 ? items.slice(0,4).map((item, index)=>(
            <Card key={item._id} item={item}/>
        )):<p>Loading....</p>
    }
    </div>
    <div className='sm:w-64 mx-auto mt-16'>
        <Link to="/recipes">
        <button type="button"
         className='py-4 px-8 hover:bg-btnColor text-secondary hover:text-white w-full transition ease-in duration-200 
                        text-center text-base font-semibold border border-[#9c02a] focus:outline-none rounded-lg '>
                        View All Recipes</button>
        </Link>

     </div>
    </div>
  )
}

export default LatestRecipe