import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Button from '../Button'

const Header = () => {
  return (
    <>
        <div className='py-5 sticky top-0 w-full z-[70] dark:bg-[#2A2A2A]'>
            <Container>
                <Flex className={"justify-between"}>
                    <div>
                        <h1 className='font-["Rubik_Moonrocks"] bg-gradient-to-tr  from-orange-500 to-red-600 bg-clip-text text-transparent font-semibold tracking-widest text-[28px]'>JISAN</h1>
                    </div>
                    <ul className='flex gap-x-5 font-["Chakra_Petch"] font-bold '>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr   from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>Home</li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>About</li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>Project</li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>Skill</li>
                        <li className='dark:text-orange-400 hover:bg-gradient-to-tr  from-orange-500 to-red-600 hover:bg-clip-text hover:text-transparent duration-700 ease-in-out text-[17px] cursor-pointer'>Contact</li>
                    </ul>
                    <div>
                        <Button className={"py-3 rounded-[5px] px-6"} btnText={"Contact me"}/>
                    </div>
                </Flex>
            </Container>
        </div>
    </>
  )
}

export default Header
