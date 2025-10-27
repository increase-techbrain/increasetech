import React, { useState } from 'react'
import Navbar from '@/Components/Navbar'
import Hero from '@/Components/Hero'
import Program from '../Components/Program'
import Text from '../Components/Text'
import Title from './Title/Title'
import About from '../Components/About'
import Campus from '../Components/Campus'
import Testimonials from '../Components/Testimonials'
import ContactUs from '../Components/ContactUs'
import Footer from '../Components/Footer'
import VideoPlay from '../Components/VideoPlay'


function Home() {

  const [play, setPlay] = useState (false);
  return (
    <div>
      <main className='min-h-screen  text-[#ff] overflow-x-hidden'>
        <Navbar  />
        <Hero />
        <Title  subTittle = 'OUR PROGRAMS' title ='What We Offer'/>
        <Program/>
        <About setPlay ={setPlay}/>
         <Title  subTittle = 'Gallery' title ='Campus Photos'/>
         <Campus/>
          <Title  subTittle = 'TESTIMONIALS' title ='What Student Say'/>
          <Testimonials/>
           <Title  subTittle = ' Contact Us' title ='Get in Touch'/>
           <ContactUs/>
           <Footer/>
           <VideoPlay play={play} setPlay={setPlay}/>
        <Text/>
      </main>

    </div>
  )
}

export default Home