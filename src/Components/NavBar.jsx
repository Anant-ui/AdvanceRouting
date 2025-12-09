import React from 'react'
import { Link } from 'react-router-dom'
const NavBar = () => {
  return (
    <div className='flex items-center py-4 px-8 bg-cyan-800 justify-between '>
      <h2  className='text-2xl font-bold'>Infinity</h2>
       <div className='flex gap-10 '>
        <Link className='text-lg semi-bold' to='/'>Home</Link>
        <Link className='text-lg semi-bold' to='/about'>About</Link>
        <Link className='text-lg semi-bold' to='/courses'>Courses</Link>
        <Link className='text-lg semi-bold'to='/product'>Product</Link>
        <Link className='text-lg semi-bold' to='/contact'>Contact</Link>

    </div>
    </div>
   

  )
}

export default NavBar
