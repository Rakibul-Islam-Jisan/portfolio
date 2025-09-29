import React from 'react'
import Container from '../Container'
import { FaHtml5, FaCss3Alt , FaReact ,FaGithub ,FaBootstrap  } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiNextdotjs } from "react-icons/si";
import { IoLogoFigma } from "react-icons/io5";
import { TbBrandFramerMotion } from "react-icons/tb";


const Skills = () => {
  return (
    <>
      <div id='skills' className='bg-[#EBECF0] py-20  z-[38] '>
        <h3 className='text-center text-[45px] text-orange-600 font-black pb-7 pt-8'>My Skills</h3>
        <Container>
        <p className='text-center w-[70%] mx-auto pb-9'>"With a strong foundation in React.js, Tailwind CSS, and modern animation tools like GSAP and Framer Motion, I create responsive, interactive, and visually appealing web applications that balance functionality, performance, and creativity to deliver outstanding user experiences."</p>
          <div className='flex justify-center gap-4 flex-wrap '>
            <div className='w-[20%] h-[150px] group hover:scale-105 duration-500 linear flex flex-col justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <FaHtml5 className='text-[45px] group-hover:text-orange-700 duration-500 linear'/>
              <h2>HTML5</h2>

            </div>
            <div className='w-[20%] h-[150px] group flex flex-col hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <FaCss3Alt className='text-[45px] group-hover:text-blue-600 duration-500 linear ' />
              <h2>CSS3</h2>
            </div>
            <div className='w-[20%] h-[150px] flex flex-col group hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <IoLogoJavascript className='text-[45px] group-hover:text-amber-300 duration-500 linear'/>
              <h3>JavaScript</h3>
            </div>
            <div className='w-[20%] h-[150px] flex  flex-col group hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <FaReact className='text-[45px] group-hover:text-blue-800 duration-500 linear' />
              <h3>React JS</h3>
            </div>
            <div className='w-[20%] h-[150px] flex flex-col group hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <RiTailwindCssFill className='text-[45px] group-hover:text-blue-400 duration-500 linear'/>
              <h3>Tailwind CSS</h3>
            </div>
            <div className='w-[20%] h-[150px] flex flex-col group hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <SiNextdotjs className='text-[45px] group-hover:text-gray-700 duration-500 linear'/>
              <h3>Next JS</h3>
            </div>
            <div className='w-[20%] h-[150px] flex flex-col  hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <FaGithub className='text-[45px]' />
              <h3>Git & Github</h3>
            </div>
            <div className='w-[20%] h-[150px] flex group flex-col hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <IoLogoFigma className='text-[45px] group-hover:text-red-700 duration-500 linear'/>
              <h3>Figma</h3>
            </div>
            <div className='w-[20%] h-[150px] flex flex-col group hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <FaBootstrap className='text-[45px] group-hover:text-purple-800 duration-500 linear' />
              <h3>Bootstrap</h3>
            </div>
            <div className='w-[20%] h-[150px] flex flex-col group hover:scale-105 duration-500 linear justify-center items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
              <TbBrandFramerMotion className='text-[45px] group-hover:text-pink-900 duration-500 linear' />
              <h3>Framer Motion</h3>
            </div>
          </div>
        </Container>
      </div>
    </>
  )
}

export default Skills
