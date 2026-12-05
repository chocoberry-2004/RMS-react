import React from 'react'
import { NavLink } from 'react-router'
import pageNotFoundImg from '../assets/404.png'

function NotFoundPage(props) {
  return (
    <div className='w-full h-screen flex justify-center items-center z-500 absolute'>
      <div className= "w-full min-h-screen flex  justify-center items-center bg-[#fbf6f2]">

        <div className="text-center">
        
          <div className="text-center flex justify-center items-center w-full mb-[-30px]">
            <h2 className='text-[var(--color-six)] text-[150px] lg:text-[300px] font-bold text-[var(--color-six)] '>4</h2>
            <img src={pageNotFoundImg} alt="notfound img" className='w-25 h-auto lg:w-50 ' />
            <h2 className='text-[var(--color-six)] text-[150px] lg:text-[300px] font-bold text-[var(--color-six)] '>4</h2>
          </div>

          <h1 className='mb-2 text-xl lg:text-3xl font-bold'>Page Not Found.</h1>

          <div className="flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-[var(--color-six)] rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-[var(--color-six)] rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-3 h-3 bg-[var(--color-six)] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>

          {
            props.hidebtn ?

            <button className='bg-[var(--color-six)] text-white w-40 lg:w-50 p-2 lg:p-3 mt-2 rounded-lg shadow-md cursor-pointer' onClick={() =>window.location.reload()}> <i className="fa-solid fa-rotate-right mr-2"></i>Refresh </button>

            :
            <NavLink to={"/"}>
              <button className='bg-[var(--color-six)] text-white w-40 lg:w-50 p-2 lg:p-3 mt-2 rounded-lg shadow-md cursor-pointer'> <i className="fa-solid fa-arrow-left"></i> Back To Home </button>
            </NavLink>
          }
        
        </div>

      </div>
    </div>
  )
}

export default NotFoundPage


