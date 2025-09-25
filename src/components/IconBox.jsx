import React from 'react'
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';
const IconBox = ({children}) => {
  // useGSAP(()=>{
  //   gsap.from(".box",{
  //           scale:0,
  //           opacity:1,
  //           duration:2,
  //           delay:1
            
  //       })
  // })
  return (
    <div className="p-[4px]  box hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-500 hover:duration-500 cursor-pointer hover:ease-in-out rounded-full bg-gradient-to-r from-orange-500 to-red-600">
      <div className="bg-[#ecf0f3] dark:bg-zinc-800  dark:shadow-[8px_8px_16px_#1A1A1A,-8px_-8px_16px_#1111]  shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff] w-[40px] h-[40px]  md:w-[45px] md:h-[45px] rounded-full flex items-center justify-center">
        {children}
      </div>
    </div>
  )
}

export default IconBox
