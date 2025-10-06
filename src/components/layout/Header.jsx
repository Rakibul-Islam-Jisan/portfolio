import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Button from '../Button'
import { ImCross } from "react-icons/im";

const Header = () => {
     const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };
  return (
    <>
        <div className='py-5 sticky  top-0 w-full z-[70]  bg-[#EBECF0]  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF]'>
            <Container>
                <Flex className={"justify-between"}>
                    <div>
                        <h1 className='font-["Rubik_Moonrocks"] bg-gradient-to-tr  from-orange-500 to-red-600 bg-clip-text text-transparent font-semibold tracking-widest text-[28px]'>JISAN</h1>
                    </div>
                    <ul className='md:flex  hidden md:visible gap-x-5 font-["Chakra_Petch"] font-bold '>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr   from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>
                            <a href='#home'>Home</a>
                        </li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>
                            <a href='#about'>About</a>
                        </li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>
                            <a href='#project'>Projects</a>
                        </li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>
                            <a href='#skills'>Skills</a>
                        </li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>
                            <a href='#contact'>Contact</a>
                        </li>
                    </ul>
                    <div>
                        <Button onClick={toggleDarkMode} className={"py-3 rounded-[5px] px-6"} btnText={"Contact me"}/>
                        
                    </div>
                </Flex>

                {/* <div className="w-[40%] mt:w-[20%] h-[450px] absolute right-0 bg-[#dcdee9]  shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] ">
                    <div className='w-[50px] md:w-[50px] md:h-[50px] md:mt-5 md:ml-5 mt-5 ml-5 h-[50px] rounded-full shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] flex justify-center items-center'>
                        <ImCross/>
                    </div>
                </div> */}
            </Container>
        </div>
    </>
  )
}

export default Header
