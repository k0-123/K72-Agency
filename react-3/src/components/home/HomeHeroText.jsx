import React from 'react'
import Video from './Video'


const HomeHeroText = () => {
return (
    <div className='text-white pt-5 text-center' >
        <div className='font-[font1] text-[9vw] uppercase leading-[8vw] flex items-center justify-center  ' >The spark for</div>
        <div className='font-[font1] text-[9vw] uppercase leading-[8vw] flex items-center justify-center' >all
            <div className='h-[8vw] w-[14vw] rounded-full overflow-hidden'>
                <Video />
            </div> things
        </div>
        <div className='font-[font1] text-[9vw] uppercase leading-[8vw] flex items-center justify-center ' >creative</div>
    </div>
)
}

export default HomeHeroText
