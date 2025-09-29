import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';
import ab from "../../assets/aboutPhoto.jpg"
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
      <div id='about' className=' bg-[#EBECF0] pt-7 about  z-30 h-screen'>

        <h2 className='text-center font-black pb-12 text-orange-600 text-[35px]'>About Myself</h2>
        <Container>
          <Flex className={"justify-between"}>
            <div className='w-[45%]'>
              <div className='w-[370px] h-[430px] flex justify-center items-center shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] '>
                <div className='w-[350px] h-[410px] flex justify-center items-center shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] '>
                  <div className='w-[330px] h-[390px] shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] '>
                    <img className='w-full h-full' src={ab}></img>
                  </div>
                </div>
              </div>
            </div>


            <div className='w-[45%]'>
              <h1 className='text-[28px] text-orange-600 font-black'>About Me</h1>
              <p className='text-zinc-600 pb-3.5'>"I am Rakibul Islam Jisan, a passionate Frontend Developer specializing in React.js, Tailwind CSS, and modern animation libraries like GSAP and Framer Motion. I love crafting responsive, interactive, and visually engaging web applications that deliver smooth user experiences."</p>
              <div className='flex flex-col gap-3.5'>
                  <Flex className={"justify-between"}>
                    <div className='w-[45%] h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                      <h2 className='uppercase text-orange-600 font-black'>Name</h2>
                      <h3>Rakibul Islam Jisan</h3>
                    </div>
                    <div className='w-[45%] h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                      <h2 className='uppercase text-orange-600 font-black'>Phone</h2>
                      <h3>+8801300899360</h3>
                    </div>
                  </Flex>
                  <Flex className={"justify-between"}>
                    <div className='w-[45%] h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                      <h2 className='uppercase text-orange-600 font-black'>experiences</h2>
                      <h3>1+ Years</h3>
                    </div>
                    <div className='w-[45%] h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                      <h2 className='uppercase text-orange-600 font-black'>Email</h2>
                      <h3>rakibulislam2001gsc@gmail.com</h3>
                    </div>
                  </Flex>
                  <Flex className={"justify-between"}>
                    <div className='w-[45%] h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                      <h2 className='uppercase text-orange-600 font-black'>Location</h2>
                      <h3>Dhaka, Bangladesh</h3>
                    </div>
                    <div className='w-[45%] h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                      <h2 className='uppercase text-orange-600 font-black'>Name</h2>
                      <h3>Rakibul Islam Jisan</h3>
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
