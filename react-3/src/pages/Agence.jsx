import {useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'
 


const Agence = () => {

    gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg",
  ]

  useGSAP(function(){
    gsap.to(imageDivRef.current,{
        scrollTrigger:{
            trigger:imageDivRef.current,
            start:"top 30%",
            end:"top -70%",
            scrub:1,
            pin:true,
            pinSpacing: true,
            pinReparent:true,
            pinType:'transform',
            anticipatePin:1,
            invalidateOnRefresh:true,
            onUpdate:(elem)=>{
                let imageIndex;
                if(elem.progress<1){
                    imageIndex = Math.floor(elem.progress * imageArray.length)
                }else{
                    imageIndex = imageArray.length - 1
                }
                imageRef.current.src = imageArray[imageIndex]

            }
        }

    })

  })
  


  return (
<div>
       <div className='section1 py-1'>
        <div ref={imageDivRef} className='absolute overflow-hidden h-[22vw] rounded-3xl w-[15vw] top-48 left-[30vw] bg-amber-500'>
             <img ref={imageRef} className='h-full w-full object-cover' src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg" alt="" /> 
        </div>
    <div className='relative font-[font2]'>
       <div className='font-[font2]  mt-[55vh]'>
        <h1 className='text-[20vw] text-center uppercase leading-[17vw] text-black'>
          SEVEN7Y
<br /> Two</h1></div>
            <div className='pl-[40%] mt-20 '>
                <p className='text-4xl w-1/2  inline text-black'>
                &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;
                    K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We’re transparent, honest and say what we mean, and when we believe in something, we’re all in.
                </p>
            </div>
    </div>
    </div>
    <div className='section2 h-screen'>

    </div>
    </div> 
  )
}

export default Agence
