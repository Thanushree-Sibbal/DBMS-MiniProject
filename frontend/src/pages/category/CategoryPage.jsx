import React from 'react'
import { useParams } from 'react-router-dom';
import CategoryWrapper from './CategoryWrapper';
import { useEffect, useState } from 'react';
import axios from 'axios'
import Card from '../../components/card';
const CategoryPage = () => {
    const {category}=useParams();
    //console.log(category);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error,setError] = useState(null);

    useEffect(()=>{
      const fetchCategoryData = async ()=>{
        setLoading(true);

        try{
            const response = await axios.get(`http://localhost:5000/api/categories/${category}`);

            setItems(response.data);
        }catch(error){
          setError(error.message || "error loading categories");
        }
      }
      fetchCategoryData();
    },[category])
  return (
    <div className='px-6 lg:px-12 py-20'>
        <h1 className='text-center text-3xl py-10 font-semibold text-secondary sm:text-6xl sm:leading-relaxed capitalize'>{category}</h1>
        <CategoryWrapper/>

        <ul className='mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
          {
            items && items?.map(item =>(
              <li>
              <Card item ={item} key={item._id} />
              </li>
            ))
          }
        </ul>
    </div>
  )
}

export default CategoryPage