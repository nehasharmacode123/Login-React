import React from 'react'

export const LoginLeft = () => {
  return (
    <aside className='relative w-full lg:w-[38%] h-64 sm:h-80 md:h-96 lg:h-auto flex'>
      <img
        src='https://img.freepik.com/free-photo/beautiful-young-woman-posing-park_1153-6549.jpg?semt=ais_user_personalization&w=740&q=80'
        alt='Team collaboration'
        className='absolute inset-0 h-full w-full object-cover'
      />

      <div className='relative z-10 flex flex-col justify-between w-full p-6 sm:p-8 md:p-10 lg:p-12 text-white bg-black/40'>
        <div className='flex items-center gap-2 font-semibold text-base sm:text-lg'>
       
           
          <img
              src='/src/assets/logo.png'
              alt='Nucleus Logo'
              className='h-9 w-auto'
            />
          <span>
            Nucleus
          </span>
        </div>

        <div className='max-w-xs sm:max-w-sm md:max-w-md'>
          <p className='text-lg sm:text-xl md:text-2xl font-semibold leading-snug'>
            “Simply all the tools that my team and I need.”
          </p>
          <div className='mt-3 sm:mt-4 text-xs sm:text-sm opacity-90'>
            <p className='font-medium'>Karen Yue</p>
            <p>Director of Digital Marketing Technology</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
