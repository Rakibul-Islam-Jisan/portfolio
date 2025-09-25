import React from 'react'
import Flex from '../Flex'
import IconBox from '../IconBox'
import { FaDribbble, FaFacebook, FaGithub, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='w-full h-[50vh] relative z-[70] bg-[#1E1F22] '>
      <div className='w-full h-0.5 bg-orange-700 absolute top-0 left-0'></div>
      <h1 className='font-black text-5xl pt-12 pb-3 text-orange-700 text-center'>Rakibul Isalm Jisan</h1>
      <h3 className='font-bold text-2xl text-zinc-400 text-center'>Frontend Developer</h3>
      <p className='w-[40%] pt-3 mx-auto text-center text-zinc-400'>print, and publishing industries for previewing layouts and visual mockups.placeholder text commonly used in the graphic, print, and publishing</p>
      <Flex className={"gap-x-5 justify-center py-5"}>
                            <IconBox><FaFacebook className='text-zinc-300'/></IconBox>
                            <IconBox><FaGithub className='text-zinc-300'/></IconBox>
                            <IconBox><FaYoutube className='text-zinc-300'/></IconBox>
                            <IconBox><FaDribbble className='text-zinc-300'/></IconBox>
                        </Flex>
    </div>
  )
}

export default Footer
