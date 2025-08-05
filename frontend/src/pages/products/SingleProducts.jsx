import React from 'react'
import { useLoaderData } from 'react-router-dom';
const SingleProducts = () => {
    const item = useLoaderData();
   
    console.log(item)
  return (
    <section className='min-h-dvh md:flex justify-center items-center md:g-eggshell'>
       <article>
        <div className='bg-white md:my-[5rem] md:py-8 pb-8 md:rounded-xl'>
            <picture>
                <img src={item.thumbnail_image} alt="Item image" className='md:max-w-[90%] w-full md:h-[570px] md:rounded-xl md:mx-auto'/>
                
            </picture>
            <div className='px-8'>
                <h1 className='text-4xl mt-12 text-secondary'>{item.name}</h1>
                <article>
                    <h2></h2>
                </article>
            </div>
        </div>
       </article>
        </section>
  )
}

export default SingleProducts