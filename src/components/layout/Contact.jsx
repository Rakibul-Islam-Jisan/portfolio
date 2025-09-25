import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import Button from '../Button';

const Contact = () => {
  return (
    <>
        <div className='bg-[#1E1F22] sticky top-0 z-[55] h-screen'>
        <div className='w-full h-0.5 bg-orange-700 absolute top-0 left-0'></div>
        <Container>
          <div className='flex justify-between'>
            <div className='w-[47%] flex flex-col gap-11 justify-center mt-28 '>
              <div className=' w-[80%] py-5 border-b-2 border-b-orange-600 px-8 text-center shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111]'>
                <h2 className='font-bold text-orange-600 text-3xl pb-4 uppercase'>Lets Connect!</h2>
                <p className='text-zinc-400'>in the graphic, print, and publishing industries for previewing layouts and visual mockups.placeholder text commonly used in the graphic, print, and publishing industries for previewing</p>
              </div>




              <div className=' w-[80%] flex flex-col gap-3.5 py-5 border-t-2 border-t-orange-600 px-8  shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111]'>
                <Flex className={"gap-x-4"}>
                  <div className='w-[50px] h-[50px] rounded-full border-2 border-orange-700 flex justify-center items-center'>
                    <FaPhoneAlt className="text-orange-700" />
                  </div>
                  <div className='flex flex-col gap-1.5'>
                      <h3 className="text-orange-700">Phone</h3>
                      <h4 className="text-zinc-400">+8801300899360</h4>
                  </div>
                </Flex>
                <Flex className={"gap-x-4"}>
                  <div className='w-[50px] h-[50px] rounded-full border-2 border-orange-700 flex justify-center items-center'>
                    <MdEmail className="text-orange-700" />
                  </div>
                  <div className='flex flex-col gap-1.5'>
                      <h3 className="text-orange-700">Email</h3>
                      <h4 className="text-zinc-400">rakibulislam2001gsc@gmail.com</h4>
                  </div>
                </Flex>
                <Flex className={" gap-x-4"}>
                  <div className='w-[50px] h-[50px] rounded-full border-2 border-orange-700 flex justify-center items-center'>
                    <FaLocationDot className="text-orange-700" />
                  </div>
                  <div className='flex flex-col gap-1.5'>
                      <h3 className="text-orange-700">Location</h3>
                      <h4 className="text-zinc-400">Dhaka, Bangladesh</h4>
                  </div>
                </Flex>
              </div>
            </div>
            <div className='w-[47%] '>


              <div className='w-[85%] border-l-2 border-l-orange-600 border-b-2 border-b-orange-600  shadow-[6px_6px_10px_#1A1A1A,-6px_-6px_10px_#1111] px-5 py-5 mt-28 '>
              <h2 className='font-bold text-2xl pb-1.5 text-orange-700'>Lets Talk</h2>
                <input className='bg-zinc-600 w-full h-[30px] py-5 outline-none pl-3' placeholder='Enter Your Name'></input>
                <input className='bg-zinc-600 my-4 w-full h-[30px] outline-none py-5 pl-3' placeholder='Enter Your Email'></input>
                <input className='bg-zinc-600 w-full h-[200px] py-1 outline-none pl-3' placeholder='Enter Your Email'></input>
                <Button className={"px-8 rounded-[5px] mt-5 py-3.5 "} btnText={"SEND MAIL"}/>
              </div>


            </div>
          </div>
        </Container>
        </div>
    </>
  )
}

export default Contact
