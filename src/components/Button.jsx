import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Button = ({ btnText, className }) => {
  const btnRef = useRef(null);

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.fromTo(
      btnRef.current,
      { scale: 0.8, opacity: 0 }, // initial state
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        
      }
    );
  }, []);

  return (
    <button
      ref={btnRef}
      className={`btn bg-gradient-to-r hover:bg-gradient-to-l 
        duration-500 ease-in-out cursor-pointer 
        from-orange-500 to-red-600 font-["Ubuntu"] font-bold text-white px-6 py-3 rounded-lg ${className}`}
    >
      {btnText}
    </button>
  );
};

export default Button;
