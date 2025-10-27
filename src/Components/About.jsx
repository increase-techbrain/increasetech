import React from 'react'

const About = ({ setPlay }) => {
  return (
    <section name='about' className="flex flex-col-reverse md:grid md:grid-cols-2 gap-17 items-center px-8 py-20 bg-gray-100 w-full">
      <div className="w-full">
        <img src="/image/6.jpg" alt="image" className='w-full h-auto rounded-2xl shadow-lg object-cover' />
        
        {/* ✅ Click this to open video */}
        <img 
          src="/image/008.png" 
          alt="play button" 
          className='w-17 h-17 bottom-56 left-65 flex justify-center relative cursor-pointer'
          onClick={() => setPlay(true)} 
        />
      </div>

      <div className="shadow rounded-l-sm">
        <h3 className='text-blue-700 text-sm uppercase font-bold tracking-wide mb-2'>ABOUT UNIVERSITY</h3>
        <h2 className='text-3xl md:text-5xl text-gray-800 font-semibold mb-6'>
          Nuturing Tomorrow's Leader Today
        </h2>

        <p className='text-gray-600 leading-relaxed mt-4 max-w-3xl mx-auto'>
          Our university is a dynamic center of learning, innovation, and transformation — 
          a place where knowledge meets purpose and ambition turns into achievement. We are 
          committed to shaping visionary leaders who will redefine the future with creativity, 
          discipline, and compassion.
          <br /><br />
          By blending academic excellence with real-world experience, we inspire students to 
          think critically, explore boldly, and lead responsibly. Our modern programs, advanced 
          research facilities, and passionate faculty work together to create an environment that 
          fuels curiosity and growth.
          <br /><br />
          Here, education goes beyond textbooks — it's about unlocking potential, embracing diversity,
          and building character. Every student is encouraged to pursue their dreams, challenge global 
          issues, and contribute meaningfully to society. Together, we are nurturing minds that will 
          create solutions, inspire change, and build a better tomorrow.
        </p>
      </div>
    </section>
  )
}

export default About
