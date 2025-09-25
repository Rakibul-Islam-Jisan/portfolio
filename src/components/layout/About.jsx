import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';
const About = () => {
  // useGSAP(()=>{
  //   gsap.from(".title",{
  //     right:"600px",
  //     duration:2,
  //     scrollTrigger:{
  //       trigger: ".tilte",
  //       markers: true,
  //       start : "top top",
  //       end: "bottom bottom",
  //       scrub : true
  //     }

  //   })
  // })
  return (
    <>
      <div className=' bg-[#1E1F22] pt-7 about sticky top-0 z-30 h-screen'>
      <div className='w-full h-0.5 bg-orange-700 absolute top-0 left-0'></div>
      <h2 className='text-center font-black pb-7 text-orange-600 text-[35px]'>About Myself</h2>
        <Container>
          <Flex className={"justify-between"}>
            <div className='w-[47%]'>
              <div className=' flex  w-[400px] border-b-2 border-b-orange-600 border-r-2 border-r-orange-600 py-4 items-center rounded-3xl shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111] flex-col gap-5'>
                <div className='w-[260px] h-[60px] shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111] border-[1px] border-orange-600 text-orange-600 rounded-full flex justify-center items-center'>
                  <h3>About Me</h3>
                </div>
                <div className='w-[260px] h-[60px] shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111] border-[1px] border-orange-600 text-orange-600 rounded-full flex justify-center items-center'>
                  <h3>My Skills</h3>
                </div>
                <div className='w-[260px] h-[60px] shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111] border-[1px] border-orange-600 text-orange-600 rounded-full flex justify-center items-center'>
                  <h3>My Education</h3>
                </div>
              </div>
            </div>
            <div className='w-[47%]'>
              <h2 className='text-orange-500'>About Me</h2>
              <p className='text-zinc-400 pt-2.5 pb-5 text-[17px] font-normal'>Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.</p>
              <div className='flex flex-col gap-4'>
                <Flex className={"gap-x-5"}>
                <div className='w-[48%] h-[100px] flex flex-col justify-center pl-2.5 justify-center hover:rounded-3xl duration-500 ease-in border-b-2 border-b-orange-600 shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111]'>
                  <h2 className='text-orange-600 font-black uppercase text-[20px]'>Name</h2>
                  <h3 className='text-zinc-400 font-bold'>Rakibul Islam Jisan</h3>
                </div>
                <div className='w-[48%] h-[100px] flex flex-col pl-2.5 justify-center hover:rounded-3xl duration-500 ease-in border-b-2 border-b-orange-600 shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111]'>
                  <h2 className='text-orange-600 font-black uppercase text-[20px]'>Phone</h2>
                  <h3 className='text-zinc-400 font-bold'>+880130089960</h3>
                </div>
              </Flex>
              <Flex className={"gap-x-5"}>
                <div className='w-[48%] h-[100px] flex flex-col pl-2.5 justify-center hover:rounded-3xl duration-500 ease-in border-b-2 border-b-orange-600 shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111]'>
                  <h2 className='text-orange-600 font-black uppercase text-[20px]'>Email</h2>
                  <h3 className='text-zinc-400 font-bold'>rakibulislam2001gsc@gmail.com</h3>
                </div>
                <div className='w-[48%] h-[100px] flex flex-col pl-2.5 justify-center hover:rounded-3xl duration-500 ease-in border-b-2 border-b-orange-600 shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111]'>
                  <h2 className='text-orange-600 font-black uppercase text-[20px]'>Experience</h2>
                  <h3 className='text-zinc-400 font-bold'>2+ Years</h3>
                </div>
              </Flex>
              </div>
            </div>
          </Flex>
        </Container>
      </div>
    </>
  )
}

export default About
