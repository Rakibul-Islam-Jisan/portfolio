import { motion } from 'framer-motion'; // Corrected import
import React from 'react';
import Container from '../Container';
import { FaReact, FaFigma, FaNodeJs, FaGithub    } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { IoLogoJavascript } from "react-icons/io";
import { AiOutlinePython } from "react-icons/ai";

const Skills = () => {
  // Define a single list of items to scroll
  const scrollItems = [<FaReact/>, <RiTailwindCssFill/>, <FaFigma />, <IoLogoJavascript/>,<AiOutlinePython/>, <FaNodeJs />, <FaGithub />,<FaReact/>];

  // Calculate the total width to scroll
  const totalWidth = scrollItems.length * 200; // 200 is the item width

  const marqueeVariants = {
    animate: {
      x: [0, -totalWidth], // Animate from 0 to -100% of the total width
      transition: {
        x: {
          repeat: Infinity,
          repeatType: 'loop',
          duration: 15, // You can adjust this for speed
          ease: 'linear',
        },
      },
    },
  };

  return (
    <>
      <div className='pt-56 overflow-hidden dark:bg-[#2A2A2A]'>
        <Container>
        <h3 className='text-center text-3xl uppercase bg-gradient-to-tr font-["Agile"] font-black from-orange-500 to-red-600 bg-clip-text text-transparent'>MY Technical Skills</h3>
        <p className='w-[70%] py-4 mx-auto text-center text-zinc-500 font-["Agile"]'>Adept in the JavaScript ecosystem, I work with modern frameworks and tools to build fast and visually engaging web applications that deliver seamless user experiences.</p>
          <div className='bg-[#2A2A2A] mx-12 py-[2.8vw]'>
            <div className='overflow-hidden rounded-3xl py-3 shadow-[inset_8px_8px_16px_#1A1A1A,inset_-8px_-8px_16px_#1111]  '>
              <motion.div
                className='flex whitespace-pre-wrap' // Use flexbox and prevent wrapping
                variants={marqueeVariants}
                animate="animate"
              >
                {/* Map over the array to create the items */}
                {scrollItems.map((item, index) => (
                  <div key={index} className='text-white hover:bg-orange-600 hover:text-black duration-500 linear rounded-[20px]   shadow-[8px_8px_16px_#1A1A1A,-8px_-8px_16px_#1111] text-5xl font-bold mx-8 px-20 py-20'>
                    {item}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Skills;