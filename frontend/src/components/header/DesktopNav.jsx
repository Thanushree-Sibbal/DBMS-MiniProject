import React from 'react'
import {Link }from 'react-router-dom'
const DesktopNav = ({menuItems, Logo}) => {
  return (
    <div className='h-16 flex justify-between items-center px-6 lg:px-12'>
       <Link to="/">
       <img src={Logo} alt="logo" />
       </Link>
       <ul className='flex gap-7'>
        {
            menuItems?.map((menu,index)=>(
                <li key ={index}>
                    <Link to={`/${menu}`} className='font-medium capitalize text-secondary'>{menu}</Link>
                </li>

            ))
        }
       
        {/* Recipes Link */}
        <li>
          <Link to="/recipes" className="font-medium capitalize text-secondary">Recipes</Link>
        </li>
      </ul>

       {/*login ans signup button */}

       <ul className='flex items-center gap-4 font-medium'>
        <li>
            <button className='text-secondary px-4 py-2 rounded'>Log In</button>
        </li>
        <li>
            <button className='text-secondary px-4 py-2 rounded'>Sign Up</button>
        </li>
       </ul>
        </div>
  )
}

export default DesktopNav