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
    <div className="p-[4px] group  box shadow-[2px_2px_5px_#BABECC,-5px_-5px_10px_#FFF] rounded-full ">
      <div className="bg-[#ecf0f3]   duration-500 ease-in-out shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF]  w-[40px] h-[40px]  md:w-[45px] md:h-[45px] rounded-full flex items-center justify-center">
        {children}
      </div>
    </div>
  )
}

export default IconBox
