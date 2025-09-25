import React from 'react'

const TitleSection = ({titleText, positions}) => {
  return (
    <>
        <div className='relative title dark:bg-[#2A2A2A] md:py-0 py-6'>
            <h2 className={`absolute title md:py-7 md:px-6 px-5 py-4 dark:bg-[#2A2A2A] rounded-2xl dark:shadow-[inset_8px_8px_16px_#1A1A1A,inset_-8px_-8px_16px_#1111]  shadow-[inset_8px_8px_16px_#d1d9e6,inset_-8px_-8px_16px_#ffffff] bg-gradient-to-tr font-["Agile"] font-black from-orange-500 to-red-600 bg-clip-text text-transparent text-2xl md:text-7xl uppercase ${positions}`}>{titleText}</h2>
        </div>
    </>
  )
}

export default TitleSection
