import React, { useRef } from 'react';
import Container from '../Container';
import IconBox from '../IconBox';
import Flex from '../Flex';
import { FaFacebook, FaGithub, FaYoutube } from 'react-icons/fa6';
import { FaDribbble } from 'react-icons/fa';
import Button from '../Button';
import ImageBox from '../ImageBox';
import profile from '../../assets/me.png';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Banner = () => {
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    gsap.from('.me', {
      scale: 0,
      opacity: 0,
      duration: 2,
      delay: 1,
    });
    gsap.from('.hi', {
      x: '70px',
      opacity: 0,
      duration: 2,
      delay: 1,
    });
    gsap.from('.name', {
      x: '70px',
      opacity: 0,
      duration: 2,
      delay: 1.3,
    });
    gsap.from('.para', {
      x: '70px',
      opacity: 0,
      duration: 2,
      delay: 1.5,
    });
  });
  return (
    <>
      <div
        id="home"
        className=" bg-[#EBECF0] ban overflow-hidden md:overflow-hidden pt-48 pb-40 z-20 m-auto  "
      >
        <Container>
          <div className=" justify-center md:flex  md:justify-between">
            <div className="md:w-[46%] w-[100%] md:flex md:justify-end flex justify-center">
              <div className="md:w-[440px] w-[350px] h-[350px]  md:h-[440px] rounded-full flex justify-center items-center  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                <div className="md:w-[410px] w-[320px] h-[320px] md:h-[410px] flex justify-center items-center rounded-full  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                  <div className="md:w-[380px] w-[290px] h-[290px] flex justify-center items-center md:h-[380px] rounded-full  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]">
                    <div className="md:w-[350px] w-[260px] h-[260px] md:h-[350px]  overflow-hidden rounded-full ">
                      <img className="w-full me h-full" src={profile}></img>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className=" w-[100%] md:mt-0 mt-5 text-center md:text-left md:w-[46%]">
              <h2 className="text-orange-600 hi leading-8 font-bold text[28px] md:text-[35px]">
                Hi I'm
              </h2>
              <h1 className="font-black name leading-[25px] md:leading-[50px] py-2 text-[35px] md:text-[45px]">
                Rakibul Islam Jisan
              </h1>
              <p className="text-zinc-500 para md:pt-2.5 pt-3.5 pb-7 md:pb-5 text-[14px] md:text-[17px] font-normal">
                A passionate Frontend Developer specializing in React.js,
                Tailwind CSS, and modern animation libraries like GSAP and
                Framer Motion. I love crafting responsive, interactive, and
                visually engaging web applications that deliver smooth user
                experiences.
              </p>
              <Flex className={'gap-x-3 justify-center md:justify-start'}>
                <Button
                  className={'py-3 px-8  rounded-[6px]'}
                  btnText={'Hire Me'}
                />
                <Button
                  className={'py-3 px-8  rounded-[6px]'}
                  btnText={'Download CV'}
                />
              </Flex>
              <Flex
                className={
                  'gap-x-5 mt-2 md:mt-0 justify-center md:justify-start py-5'
                }
              >
                <IconBox>
                  <FaFacebook className="text-zinc-700" />
                </IconBox>
                <IconBox>
                  <FaGithub className="text-zinc-700" />
                </IconBox>
                <IconBox>
                  <FaYoutube className="text-zinc-700" />
                </IconBox>
                <IconBox>
                  <FaDribbble className="text-zinc-700" />
                </IconBox>
              </Flex>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Banner;
