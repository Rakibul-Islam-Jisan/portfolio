import React from 'react';
import Flex from '../Flex';
import Container from '../Container';
import IconBox from '../IconBox';
import { MdArrowOutward } from 'react-icons/md';
import { HiOutlineCodeBracket } from 'react-icons/hi2';
import projectOne from '../../assets/projectOne.jpeg';
import projectTwo from '../../assets/projectTwo.jpeg';
import projectThree from '../../assets/projectThree.jpeg';
import Button from '../Button';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  return (
    <div id="project" className="bg-[#EBECF0]   z-40 py-20">
      <h2 className="text-center font-black pb-4 pt-15 text-orange-600 text-[35px]">
        My Projects
      </h2>

      <Container>
        <Flex
          className={
            'gap-x-6 justify-center md:gap-4 gap-3.5 md:flex-nowrap flex-wrap my-10'
          }
        >
          <div className="py-1.5 px-3.5 rounded-2xl  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] active:bg-purple-900 active:text-white">
            Landing Page
          </div>
          <div className="py-1.5 px-3.5 rounded-2xl  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] active:bg-purple-900 active:text-white">
            E-commerce
          </div>
          <div className="py-1.5 px-3.5 rounded-2xl  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] active:bg-purple-900 active:text-white">
            Portfolio
          </div>
          <div className="py-1.5 px-3.5 rounded-2xl shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] active:bg-purple-900 active:text-white">
            Responsive
          </div>
        </Flex>

        <Flex className={'md:flex-row flex-col md:gap-0 gap-7 justify-between'}>
          <div className=" w-[90%] md:w-[30%] h-[520px] rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
            <div className="w-full h-[210px] flex justify-center items-center overflow-hidden rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
              <img
                className="w-[95%] h-[95%] rounded-2xl "
                src={projectOne}
              ></img>
            </div>
            <div className=" ">
              <Flex
                className={'gap-x-2 gap-y-3 flex-wrap justify-center pt-4 '}
              >
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  React JS
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  Tailwind CSS
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  GSAP
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  Locomotive JS
                </div>
              </Flex>
              <h2 className="text-center pt-4.5 pb-2.5 text-[19px] font-bold">
                Ochi - Landing Page
              </h2>
              <p className="w-[85%] mx-auto text-center">
                "A beautifull Website called Ochi , full responsive and animated
                website with smooth scrolling effects"
              </p>
              <Flex className={'gap-x-6 justify-center'}>
                <div className="w-[60px] h-[60px]  flex justify-center items-center group shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] rounded-full">
                  <FaArrowUpRightFromSquare className="group-hover:text-orange-700 duration-500 linear" />
                </div>
                <div className="w-[60px] h-[60px] flex justify-center items-center group  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] rounded-full">
                  <FaGithub className="group-hover:text-orange-700 duration-500 linear" />
                </div>
              </Flex>
            </div>
          </div>
          <div className=" w-[90%] md:w-[30%] h-[520px] rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
            <div className="w-full h-[210px] flex justify-center items-center overflow-hidden rounded-2xl   shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
              <img
                className="w-[95%] h-[95%] rounded-2xl "
                src={projectTwo}
              ></img>
            </div>
            <div className=" ">
              <Flex
                className={'gap-x-2 gap-y-3 flex-wrap justify-center pt-4 '}
              >
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  React JS
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  Tailwind CSS
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  Redux
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl  shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  API
                </div>
              </Flex>
              <h2 className="text-center pt-4.5 pb-2.5 text-[19px] font-bold">
                Orebi - Ecommerce Website
              </h2>
              <p className="w-[85%] mx-auto text-center">
                "A beautifull E-commerce Website called Orebi with react slider,
                Product API, Redux Functionality"
              </p>
              <Flex className={'gap-x-6 mt-12 justify-center'}>
                <div className="w-[60px] h-[60px]  flex justify-center items-center group shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] rounded-full">
                  <FaArrowUpRightFromSquare className="group-hover:text-orange-700 duration-500 linear" />
                </div>
                <div className="w-[60px] h-[60px] flex justify-center items-center group  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] rounded-full">
                  <FaGithub className="group-hover:text-orange-700 duration-500 linear" />
                </div>
              </Flex>
            </div>
          </div>
          <div className="w-[90%] md:w-[30%] h-[520px] rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
            <div className="w-full h-[210px] flex justify-center items-center overflow-hidden rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
              <img
                className="w-[95%] h-[95%] rounded-2xl "
                src={projectThree}
              ></img>
            </div>
            <div className=" ">
              <Flex
                className={'gap-x-2 gap-y-3 flex-wrap justify-center pt-4 '}
              >
                <div className="py-1.5 px-3.5 rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  HTML
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  Tailwind CSS
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  GSAP
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  JavaScript
                </div>
                <div className="py-1.5 px-3.5 rounded-2xl shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]">
                  Locomotive JS
                </div>
              </Flex>
              <h2 className="text-center pt-4.5 pb-2.5 text-[19px] font-bold">
                ToGoodCo - Landing Page
              </h2>
              <p className="w-[85%] mx-auto text-center">
                "A beautifull Website called ToGoodCo , full responsive and
                animated website with smooth scrolling effects"
              </p>
              <Flex className={'gap-x-6 justify-center'}>
                <div className="w-[60px] h-[60px] flex justify-center items-center group shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] rounded-full">
                  <FaArrowUpRightFromSquare className="group-hover:text-orange-700 duration-500 linear" />
                </div>
                <div className="w-[60px] h-[60px] flex justify-center items-center group shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] rounded-full">
                  <FaGithub className="group-hover:text-orange-700 duration-500 linear" />
                </div>
              </Flex>
            </div>
          </div>
        </Flex>
        <Flex className={'justify-center mt-10'}>
          <Button
            className={'py-3 px-7 rounded-[10px]'}
            btnText={'Check my Github'}
          />
        </Flex>
      </Container>
    </div>
  );
};

export default Projects;
