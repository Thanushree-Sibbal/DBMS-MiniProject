import React from 'react'
import AboutImg from "../../assets/about.jpg"
const AboutSection = () => {
  return (
    <div className='overflow-hidden flex md:flex-row flex-col
         justify-between items-center sm:my-20 my-4 md:gap-20 gap-12 px-5 lg:px-10'>
           
            <div className='text-start sm:w-1/2'>
                <h2 className='text-3xl font-semibold text-secondary sm:text-5xl sm:leading-relaxed'>About Us</h2>
                <p className='text-xl mt-4 text-[#5c5c5c]'>At <span className='text-orange-400'>ForkCast</span>, we believe cooking should be simple, fun, and inspiring. 
                Our platform brings you easy-to-follow recipes, creative twists on classics, 
                and tips to make every meal memorable. Whether you're a beginner or a seasoned cook,
                     we're here to fuel your passion for food.<br/><br/><span className='text-black'>Founded by:</span><br/><br/>S Thanushree (1JT23CS136)<br/>Sreepriya B M (1JT23CS158)<br/>Maanya Vittal B G (1JT23CS192)</p>
                     <div className='lg:mt-0 lg:flex-shrink-0'>
                       
                     </div>
            </div>

             <div>
                
                <img src={AboutImg} alt="About Image" className='rounded-md' />
            </div>
         </div>
  )
}

export default AboutSection