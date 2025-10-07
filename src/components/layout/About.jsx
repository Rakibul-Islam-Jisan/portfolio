import React from 'react';
import Container from '../Container';
import Flex from '../Flex';
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';
import ab from '../../assets/aboutPhoto.jpg';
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
      <div id="about" className=" bg-[#EBECF0] pt-7 about  z-30 h-screen">
        <h2 className="text-center font-black pb-12 text-orange-600 text-[35px]">
          About Myself
        </h2>
        <Container>
          <div className="md:flex items-center justify-between">
            <div className=" w-[100%] flex justify-center md:w-[45%]">
              <div className="md:w-[370px] w-[250px] h-[310px] md:h-[430px] flex justify-center items-center shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] ">
                <div className="md:w-[350px] w-[230px] h-[290px] md:h-[410px] flex justify-center items-center shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] ">
                  <div className="md:w-[330px] w-[210px] h-[270px] md:h-[390px] shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] ">
                    <img className="w-full h-full" src={ab}></img>
                  </div>
                </div>
              </div>
            </div>

            <div className=" w-[100%] md:w-[45%]">
              <h1 className="text-[28px] md:text-left text-center md:pt-0 pt-5 text-orange-600 font-black">
                About Me
              </h1>
              <p className="text-zinc-600 pb-3.5 md:text-left text-center">
                "I am Rakibul Islam Jisan, a passionate Frontend Developer
                specializing in React.js, Tailwind CSS, and modern animation
                libraries like GSAP and Framer Motion. I love crafting
                responsive, interactive, and visually engaging web applications
                that deliver smooth user experiences."
              </p>
              <div className="flex flex-col md:mt-0 mt-3.5 gap-3.5">
                <Flex
                  className={
                    '  flex-col gap-4 md:gap-0 md:flex-row justify-center   md:justify-between'
                  }
                >
                  <div className="md:w-[45%] w-[70%] h-[70px] md:h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                    <h2 className="uppercase text-orange-600 font-black">
                      Name
                    </h2>
                    <h3>Rakibul Islam Jisan</h3>
                  </div>
                  <div className="md:w-[45%] w-[70%] h-[70px] md:h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                    <h2 className="uppercase text-orange-600 font-black">
                      Phone
                    </h2>
                    <h3>+8801300899360</h3>
                  </div>
                </Flex>

                <Flex
                  className={
                    ' justify-center md:justify-between flex-col gap-4 md:gap-0 md:flex-row'
                  }
                >
                  <div className="md:w-[45%] w-[70%] h-[70px] md:h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                    <h2 className="uppercase text-orange-600 font-black">
                      experiences
                    </h2>
                    <h3>1+ Years</h3>
                  </div>
                  <div className="md:w-[45%] w-[70%] h-[70px] md:h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                    <h2 className="uppercase text-orange-600 font-black">
                      Email
                    </h2>
                    <h3>rakibulislam2001gsc@gmail.com</h3>
                  </div>
                </Flex>
                <Flex
                  className={
                    ' justify-center md:justify-between  flex-col gap-4 md:gap-0 md:flex-row'
                  }
                >
                  <div className="md:w-[45%] w-[70%] h-[70px] md:h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                    <h2 className="uppercase text-orange-600 font-black">
                      Location
                    </h2>
                    <h3>Dhaka, Bangladesh</h3>
                  </div>
                  <div className="md:w-[45%] w-[70%] h-[70px] md:h-[100px] pl-4 flex flex-col justify-center shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                    <h2 className="uppercase text-orange-600 font-black">
                      Projects
                    </h2>
                    <h3>20+</h3>
                  </div>
                </Flex>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default About;
