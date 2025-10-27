import React, { useState, useEffect } from 'react';
import { PiPhoneCall } from 'react-icons/pi';
import { Link } from "react-scroll";
import { Menu, X } from 'lucide-react';

const NavItems = [
  { name: 'Home', href: 'hero' },
  { name: 'Program', href: 'program' },
  { name: 'About Us', href: 'about' },
  { name: 'Campus', href: 'campus' },
  { name: 'Testimonials', href: 'testimonial' }
];

export default function Navbar() {
  const [show, setShow] = useState(false);
  const [sidebar, setSidebar] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`w-full fixed top-0 left-0 z-50 transition-all duration-500 ${show ? 'bg-blue-700 shadow-lg' : 'bg-transparent'}`}>
      <div className="w-full flex justify-between items-center py-4 px-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <img src="/image/78.png" alt="logo" className='w-12 h-10' />
          <h1 className='font-bold text-2xl text-white'>increaseTech</h1>
        </div>

        <ul className="hidden md:flex items-center gap-6">
          {NavItems.map((item, key) => (
            <li key={key}>
              <Link to={item.href} smooth={true} duration={600} offset={-190} className="text-white cursor-pointer hover:text-blue-300 transition-colors duration-300">{item.name}</Link>
            </li>
          ))}
        </ul>

        {/* ✅ DESKTOP CONTACT BUTTON */}
        <Link
          to='contact'
          smooth={true}
          duration={600}
          offset={-190}
          className='hidden md:flex rounded-lg py-3 px-6 bg-white text-blue-600 hover:bg-blue-400 hover:text-blue-50 shadow-lg gap-2 items-center transition-all duration-300 cursor-pointer'>
          <PiPhoneCall size={23} /> Contact Us
        </Link>

        <button className="md:hidden text-white" onClick={() => setSidebar(true)}>
          <Menu size={30} />
        </button>
      </div>

      {sidebar && (
        <div className="fixed top-0 right-0 h-full w-[50%] bg-blue-700 p-6 shadow-lg flex flex-col z-50">
          <button className="text-white self-end mb-6" onClick={() => setSidebar(false)}>
            <X size={30} />
          </button>
          <ul className="space-y-6 text-white text-lg">
            {NavItems.map((item, key) => (
              <li key={key}>
                <Link
                  to={item.href}
                  smooth={true}
                  duration={600}
                  offset={-190}
                  onClick={() => setSidebar(false)} // ✅ closes when link is clicked
                  className="cursor-pointer hover:text-blue-300 transition">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link
              to='contact'
              smooth={true}
              duration={600}
              offset={-190}
              onClick={() => setSidebar(false)}
              className='flex rounded-md py-2.5 px-5 text-xs bg-white text-blue-600 hover:bg-blue-400 hover:text-white shadow-md gap-1.5 items-center transition-all duration-300 cursor-pointer w-fit'>
              <PiPhoneCall size={16} /> Contact
            </Link>
          </div>


        </div>
      )}
    </nav>
  );
}
