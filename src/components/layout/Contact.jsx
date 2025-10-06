import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { FaPhoneAlt, FaWhatsapp  } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import Button from '../Button';
import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { FaFacebook, FaGithub, FaYoutube } from "react-icons/fa6";

const Contact = () => {
  return (
    <>
        <div id='contact' className='bg-[#EBECF0]  z-[55] py-20'>
       
        <Container>
        <h2 className='text-center text-[30px] text-orange-600 font-black pb-3.5 pt-5'>Get In Touch</h2>
        <p className='text-center'>“I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.”</p>
          <Flex className={"pt-12 md:flex-row flex-col md:gap-0 gap-12 justify-around"}>
            <div className=' w-[85%] md:w-[35%] rounded-tl-[70px] rounded-br-[70px] h-[500px] flex flex-col gap-3 items-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
            <h3 className='text-center text-[25px] pt-10 text-orange-600 font-black'>Get In Touch</h3>
            <p className='text-center text-[15px] pb-3.5 font-semibold  '>used in the graphic, print, and publishing industries for previewing layouts and visual mockups.</p>
              <div className='w-[70%] flex items-center gap-x-2 rounded-full h-[60px] shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]'>
                <div className='w-[55px] h-[55px] flex justify-center items-center rounded-full shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                  <MdOutlineEmail className='text-[20px]'/>
                </div>
                <h3 className='text-[13px] md:text-[17px]'>rakibulislam2001gsc@gmail.com</h3>
              </div>


              <div className='w-[70%] flex items-center gap-x-2 rounded-full h-[60px] shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]'>
                <div className='w-[55px] h-[55px] flex justify-center items-center rounded-full shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                  <FaWhatsapp  className='text-[20px]'/>
                </div>
                <h3>+88013008899360</h3>
              </div>

              <div className='w-[70%] flex items-center gap-x-2 rounded-full h-[60px] shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]'>
                <div className='w-[55px] h-[55px] flex justify-center items-center rounded-full shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                  <IoLocationOutline  className='text-[20px]'/>
                </div>
                <h3>Dhaka, Bangladesh</h3>
              </div>


              <div className='flex mt-4 gap-x-3.5'>
                <div className='shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] w-[50px] h-[50px] rounded-full flex justify-center items-center'>
                  <FaFacebook className='text-[20px]'/>
                </div>
                <div className='shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] w-[50px] h-[50px] rounded-full flex justify-center items-center'>
                  <FaGithub className='text-[20px]'/>
                </div>
                <div className='shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] w-[50px] h-[50px] rounded-full flex justify-center items-center'>
                  <FaYoutube className='text-[20px]'/>
                </div>
              </div>
            </div>
            <div className=' w-[85%] md:w-[35%] rounded-tr-[70px] md:rounded-tl-[70px] rounded-bl-[70px] md:rounded-br-[70px] h-[510px] flex gap-6 flex-col items-center  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                <h2 className='text-center text-2xl font-bold pt-3'>Message Me</h2>
                <input className='w-[70%] rounded-full pl-4 outline-blue-300  h-[50px] shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] ' placeholder='Enter Your Full Name'></input>
                <input className='w-[70%] rounded-full pl-4 outline-blue-300  h-[50px] shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] ' placeholder='Enter Your Email Adress'></input>
                <textarea className='w-[70%] h-[200px] outline-blue-300 pl-4 pt-4 rounded-3xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]' placeholder='Enter Your Message here'></textarea>
                <button className='w-[30%] shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] py-3.5 rounded-2xl'>Message Me</button>
            </div>
          </Flex>
        </Container>
        </div>
    </>
  )
}

export default Contact
