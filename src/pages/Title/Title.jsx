import React from 'react'

function Title({subTittle, title}) {
  return (
    <div>
      <p className=' text-center text-2xl  text-blue-950 m-[55px_0_10px]'>{subTittle}</p>
      <h2 className='text-4xl text-center  text-black font-semibold mb-5'>{title}</h2>
    </div>
  )
}

export default Title
