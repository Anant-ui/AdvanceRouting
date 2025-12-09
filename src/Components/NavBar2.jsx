import React from 'react'
import { useNavigate } from 'react-router-dom'


const NavBar2 = () => {

     const navigate =  useNavigate ()


  return (

    <div className='py-2 px-5 bg-cyan-800'>
       <button 
        onClick={() => navigate('/')} 
        className='bg-amber-700 px-5 py-2 justify-center rounded m-2 cursor-pointer active:scale-95'>
        Go to Home page
         </button>

        <button 
        onClick={() => navigate(-1)} 
        className='bg-amber-700 px-5 py-2 justify-center rounded m-2 cursor-pointer active:scale-95'>
       Go Back
       </button>
       
         <button 
        onClick={() => navigate(+1)} 
        className='bg-amber-700 px-5 py-2 justify-center rounded m-2 cursor-pointer active:scale-95'>
       Next
       </button>
    </div>
  )
}

export default NavBar2
