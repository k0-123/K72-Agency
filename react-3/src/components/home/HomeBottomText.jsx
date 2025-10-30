import React from 'react'
import { Link } from 'react-router-dom'


const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-2 '>
      <Link className='text-[7.5vh] hover:border-[#D3FD50] hover:text-[#D3FD50] text-white leading-[6vw] uppercase border-3 border-white rounded-full px-8 pt-3 pb-0' to='/project'>Projects</Link>
      <Link className='text-[7.5vh] hover:border-[#D3FD50] hover:text-[#D3FD50] text-white leading-[6vw] uppercase border-3 border-white rounded-full px-8 pt-3 pb-0' to='/Agence'>Agence</Link>
    </div>
  )
}

export default HomeBottomText
