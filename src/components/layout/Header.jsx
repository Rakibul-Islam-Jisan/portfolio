import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Button from '../Button'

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
                    <ul className='flex gap-x-5 font-["Chakra_Petch"] font-bold '>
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
            </Container>
        </div>
    </>
  )
}

export default Header
