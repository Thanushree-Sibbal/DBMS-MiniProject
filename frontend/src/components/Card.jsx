import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegClock } from "react-icons/fa6";
const Card = ({item}) => {
    const categoryStyles ={
        Starters: {backgroundColor: "#f0f5c4", color: "#59871f"},
        Breakfast: {backgroundColor :"#efedfa", color:"#3c3a8f"},
        Lunch:{backgroundColor :"#e5f7f3" ,color:"#1f8787"},
        Desserts: {backgroundColor :"#e8f5fa", color:"#39a9e"},
        Sides: {backgroundColor: "#feefc9", color:"#d16400"},
        Drinks: {backgroundColor: "#ffeae3", color: "#f0493e"},
        default: {backgroundColor:"#fff", color: "#000"}
    };
    const getCategoryStyle = (category)=>{
        return categoryStyles[category] || categoryStyles.default;
    }
    const categoryStyle = getCategoryStyle(item?.category)
    const moreInfo = Array.isArray(item.more) ? item.more[0] : item.more;

  return (
    <div className='container mx-auto flex justify-center md:justify-start'>
        <div className='max-w-sm'>
            <div className='bg-white relative shadow-lg hover:shadow-xl transition duration-500 rounded-lg'>
                <img src={item.thumbnail_image} alt="thumbnail_image" className='rounded-t-lg relative z-0'/>
                <div className='py-6 px-5 rounded-lg bg-white'>
                    <Link to={`/items/${item._id}`}>

                    <h1 className='text-gray-700 font-bold text-2xl mb-8 hover:text-gray-900 hover:cursor-pointer'>{item?.name}</h1>
                    </Link>
                
                    <div className='flex justify-between items-center flex-wrap '>
                        <button className={'mt-6 py-2 px-4 font-medium rounded-lg shadow-md hover:shadow-lg transition duration-300'}
                        style={{
                            backgroundColor: categoryStyle.backgroundColor,
                            color: categoryStyle.color,
                        }}
                        >{item?.category}</button>

                        <div className='flex items-center py-2 mt-6'>
                            <FaRegClock />
                            <span className='ml-1'>{moreInfo?.prep_time || '-'}</span>
                        </div>
                    </div>


                </div>
                <div className='absolute top-2 right-2 z-50 py-2 px-4 bg-white rounded-lg'>
                    <span className='font-medium text-black text-sm'>{moreInfo?.difficulty || 'N/A'}</span>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Card