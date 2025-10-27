import React from 'react'

function Program() {
  return (
    <div name='program' className='  grid  md:grid-cols-3 gap-6 mt-6  mx-auto  '>

      <div className=" relative p-6  shadow-2xl rounded-2xl group overflow-hidden " >
        <img src="/image/09.jpg" alt="" className='rounded-2xl w-full h-auto transition-transform duration-300 group-hover:scale-110' />
        <div className="absolute inset-0 bg-black/50  flex flex-col items-center justify-center text-white 
         opacity-0 group-hover:opacity-100 transition-all duration-500  ">
          <img src="/image/reading.png" alt="icon" className='w-19 h-19  mb-3 transition-transform duration-500 group-hover:scale-125' />
          <p>Graduate Degree</p>
        </div>
      </div>

      <div className=" p-6  shadow-2xl rounded-2xl relative group overflow-hidden ">
        <img src="/image/90.jpg" alt="" className='rounded-2xl w-full h-auto transition-transform duration-300 group-hover:scale-105 ' />
        <div className=" absolute inset-0 bg-black/50 flex flex-col items-center justify-center  text-white
        opacity-0 group-hover:opacity-100 transform- all duration-500  ">
          <img src="/image/on.png" alt="icon" className='w-19 h-19  mb-3 transition-transform duration-500 group-hover:scale-125' />
          <p>Masters Degree</p>
        </div>
      </div>



      <div className="relative p-6 rounded-2xl shadow-2xl group overflow-hidden">
        <img src="/image/67.jpg" alt="" className=' rounded-2xl w-full h-auto transition-transform duration-300  group-hover:scale-105' />
        <div className="absolute inset-0  bg-black/50 flex flex-col items-center justify-center text-white 
         opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl">
          <img src="/image/degre.png" className='w-19 h-19 mb-3 transition-transform duration-500 group-hover:scale-125' />
          <p className='font-semibold text-lg '>Post Graduate</p>

        </div>

      </div>

    </div>
  )
}

export default Program
