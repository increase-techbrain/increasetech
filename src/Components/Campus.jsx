
import { ArrowRight } from 'lucide-react'
import React from 'react'

function Campus() {
    return (
        <div name='campus' className=' grid grid-cols-2  md:grid-cols-3 gap-6  mt-6 mx-auto'>

            <div className="p-6 w-full rounded-2xl shadow-lg overflow-hidden group">
                <img src="/image/gg.jpg" alt="" className='w-full h-80 rounded-lg transition-transform duration-500 group-hover:scale-110' />

            </div>
            <div className="p-6 w-full rounded-2xl shadow-lg overflow-hidden group">
                <img src="/image/th.jpg" alt="" className='w-full h-80 rounded-lg transition-transform duration-500 group-hover:scale-110 ' />

            </div>
            <div className="p-6 w-full rounded-2xl shadow-lg overflow-hidden group">
                <img src="/image/i7.jpg" alt="" className='w-full h-80 rounded-lg transition-transform duration-500 group-hover:scale-110' />

            </div>
            <div className="p-6 w-full rounded-2xl shadow-lg overflow-hidden group">
                <img src="/image/y.jpg" alt="" className='w-full h-80 rounded-lg transition-transform duration-500 group-hover:scale-110' />

            </div>

            <div className="p-6 w-full rounded-2xl shadow-lg overflow-hidden group">
                <img src="/image/9.jpg" alt="" className='w-full h-80 rounded-lg transition-transform duration-500 group-hover:scale-110' />

            </div>
            <div className="p-6 w-full rounded-2xl shadow-lg overflow-hidden group">
                <img src="/image/o.jpg" alt="" className='w-full h-80 rounded-lg transition-transform duration-500 group-hover:scale-110' />

            </div>
            <div className="w-full flex justify-center items-center my-6 md:relative left-113  ">
                <button className="rounded-full shadow-2xl px-6 py-4 flex items-center gap-2 text-white bg-blue-400 font-medium cursor-pointer hover:bg-blue-700 transition-all duration-300 outline-none">
                    See More Here <ArrowRight  />
                </button>
            </div>

        </div>
    )
}

export default Campus


