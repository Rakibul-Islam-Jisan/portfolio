import React from 'react'
import Flex from '../Flex'
import IconBox from '../IconBox'
import { FaDribbble, FaFacebook, FaGithub, FaYoutube } from 'react-icons/fa'
import { FaArrowTurnUp } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='w-full  relative  text-center py-20 bg-[#EBECF0] '>
      <h3 className='text-[30px] uppercase'>Rakibul Islam Jisan &copy;</h3>
      <p>All Rights Resurbed</p>
      <Flex className={"gap-x-5 justify-center py-5"}>
                            <IconBox><FaFacebook className='text-zinc-700'/></IconBox>
                            <IconBox><FaGithub className='text-zinc-700'/></IconBox>
                            <IconBox><FaYoutube className='text-zinc-700'/></IconBox>
                            <IconBox><FaDribbble className='text-zinc-700'/></IconBox>
                        </Flex>
                        <div  className='md:w-[60px] w-[35px] h-[35px] md:h-[60px] absolute md:right-10 right-3.5 bottom-5 md:bottom-14 rounded-full shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] flex justify-center items-center '>
                          <a href='home' className='flex justify-center items-center'>
                            <FaArrowTurnUp/>
                          </a>
                        </div>
    </div>
  )
}

export default Footer
