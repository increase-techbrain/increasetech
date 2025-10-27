import React from 'react'

function Footer() {
  return (
    <footer  className=' flex flex-col md:flex-row items-center justify-between px-6  py-6 mt-12 
     border-t  text-gray-800 max-w-6xl mx-auto  '>

        <p className='tex-sm'>&copy; IncreaseTech</p>
        <ul className='flex gap-6 mt-4 md:mt-0 text-sm'>
            <li className='hover:text-blue-600 cursor-pointer transition'>Term of Service </li>
            <li className='hover:text-blue-600 cursor-pointer transition'>Privacy Policy</li>
        </ul>

    </footer>
  )
}

export default Footer
