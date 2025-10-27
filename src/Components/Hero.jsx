import React from 'react';
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section name='hero' className=' w-full min-h-screen bg-no-repeat bg-cover bg-center  flex flex-col-1 justify-center text-center pt-32' style={{ backgroundImage: "url('/image/r3.jpg')" }} >
      <div className="absolute inset-0  bg-black/49 backdrop-blur-sm"></div>

      <div className="relative   z-15 max-w-3xl mx-auto px-4 ">
        <h1 className='text-3xl md:text-6xl font-bold text-white leading-tight text-center'>

          Shaping the Future with Smart Technology

        </h1>
        <p className="text-lg  text-gray-200 mt-4  text-center max-w-2xl mx-auto">
          Combining innovation and learning to prepare every student for success in a digital world.
          We design, build, and deliver next-generation digital solutions that empower businesses to grow and innovate.
        </p>
         <div className="w-full flex justify-center items-center  md:relative left-13  mt-10 ">
                        <button className="rounded-full shadow-2xl px-6 py-4 flex items-center gap-2 text-black bg-white font-medium cursor-pointer hover:bg-blue-300 hover:text-white transition-all duration-300 outline-none">
                            Explore More <ArrowRight  />
                        </button>
                    </div>


      </div>








    </section>


  );
}

export default Hero;
