import React, { useRef } from 'react'
import Container from '../Container'
import IconBox from '../IconBox'
import Flex from '../Flex'
import { FaFacebook, FaGithub, FaYoutube } from "react-icons/fa6";
import { FaDribbble } from "react-icons/fa";
import Button from '../Button';
import ImageBox from '../ImageBox';
import profile from "../../assets/me.png"
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Banner = () => {
    
    gsap.registerPlugin(ScrollTrigger);
    useGSAP(()=>{
        gsap.from(".me",{
            scale: 0,
            opacity:0,
            duration:2,
            delay:1
            
        })
        gsap.from(".hi",{
            x: "70px",
            opacity:0,
            duration:2,
            delay:1
            
        })
        gsap.from(".name",{
            x: "70px",
            opacity:0,
            duration:2,
            delay:1.3
            
        })
        gsap.from(".para",{
            x: "70px",
            opacity:0,
            duration:2,
            delay:1.5
            
        })
        
       
       
        
    })
    return (
        <>
            <div id='home' className=' bg-[#EBECF0] ban  py-40 z-20 m-auto  '>
                <Container>
                    <div className='flex justify-between'>
                    <div className='w-[46%] flex justify-end'>

                        <div className='w-[440px] h-[440px] rounded-full flex justify-center items-center  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]'>

                    <div className='w-[410px] h-[410px] flex justify-center items-center rounded-full  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                    <div className='w-[380px] flex justify-center items-center h-[380px] rounded-full  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
                        <div className='w-[350px] h-[350px]  overflow-hidden rounded-full '>
                            <img className='w-full me h-full' src={profile}></img>
                        </div>
                        </div>
                        </div>

</div>
                    </div>
                    <div className='w-[46%]'>
                        <h2 className='text-orange-600 hi leading-8 font-bold text-[35px]'>Hi I'm</h2>
                        <h1 className='font-black name leading-[50px] py-2 text-[45px]'>Rakibul Islam Jisan</h1>
                        <p className='text-zinc-400 para pt-2.5 pb-5 text-[17px] font-normal'>Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.</p>
                        <Flex className={"gap-x-3"}>
                            <Button className={"py-3 px-8  rounded-[6px]"} btnText={"Hire Me"} />
                            <Button className={"py-3 px-8  rounded-[6px]"} btnText={"Download CV"} />
                        </Flex>
                        <Flex className={"gap-x-5 py-5"}>
                            <IconBox><FaFacebook className='text-zinc-700'/></IconBox>
                            <IconBox><FaGithub className='text-zinc-700'/></IconBox>
                            <IconBox><FaYoutube className='text-zinc-700'/></IconBox>
                            <IconBox><FaDribbble className='text-zinc-700'/></IconBox>
                        </Flex>
                    </div>
                </div>
                </Container>
            </div>
        </>
    )
}

export default Banner
