import React from 'react'
import Flex from '../Flex'
import Container from '../Container'
import IconBox from '../IconBox'
import { MdArrowOutward } from "react-icons/md";
import { HiOutlineCodeBracket } from "react-icons/hi2";


const Projects = () => {
  return (
    <div className='bg-[#1E1F22] sticky top-0 z-40 h-screen'>
    <div className='w-full h-0.5 bg-orange-700 absolute top-0 left-0'></div>
        <h2 className='text-center font-black pb-7 pt-20 text-orange-600 text-[35px]'>My Projects</h2>
        <Container>
          <Flex className={"justify-between pt-28"}>
            <div className='w-[23%] relative group shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#2A2A2A] h-[250px] border-b-2 overflow-hidden border-dotted border-b-orange-600 border-l-orange-600'>
              <div className='w-full h-1/2 bg-orange-600 group-hover:bottom-0 duration-500 ease-in-out absolute -bottom-[50%]'>
                <Flex className={"justify-center pt-4 gap-x-4"}>
                  <div className='w-[60px] flex justify-center items-center h-[60px] rounded-full bg-[#1A1A1A]'>
                    <MdArrowOutward className='text-orange-700 text-2xl' />
                  </div>
                  <div className='w-[60px] flex justify-center items-center h-[60px] rounded-full bg-[#1A1A1A]'>
                    <HiOutlineCodeBracket className='text-orange-700 text-2xl font-bold' />
                  </div>
                </Flex>
              </div>
            </div>
            <div className='w-[23%] relative group shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#2A2A2A] h-[250px] border-b-2 overflow-hidden border-dotted border-b-orange-600 border-l-orange-600'>
              <div className='w-full h-1/2 bg-orange-600 group-hover:bottom-0 duration-500 ease-in-out absolute -bottom-[50%]'></div>
            </div>
            <div className='w-[23%] relative group shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#2A2A2A] h-[250px] border-b-2 overflow-hidden border-dotted border-b-orange-600 border-l-orange-600'>
              <div className='w-full h-1/2 bg-orange-600 group-hover:bottom-0 duration-500 ease-in-out absolute -bottom-[50%]'></div>
            </div>
            <div className='w-[23%] relative group shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#2A2A2A] h-[250px] border-b-2 overflow-hidden border-dotted border-b-orange-600 border-l-orange-600'>
              <div className='w-full h-1/2 bg-orange-600 group-hover:bottom-0 duration-500 ease-in-out absolute -bottom-[50%]'></div>
            </div>
          </Flex>
        </Container>
    </div>
  )
}

export default Projects
