
import { ArrowLeft, ArrowRight } from 'lucide-react';
import React, { useState } from 'react'

const testimonial = [
    {
        id: 1,
        name: "Sarah Jackson",
        text: "increaseTech transformed the way I learn  their interactive programs helped me gain real-world tech skills.",
        dep: "Software Engineering Student",
        image: "/image/pic-44.jpg",
    },
    {
        id: 2,
        name: "Michael David",
        text: "The lecturers are amazing and the community is inspiring. I’m proud to be part of a university shaping the future!",
        dep: "Data Science Student",
        image: "/image/pic-1.png",
    },

    {
        id: 3,
        name: "Emily Brown",
        text: "Great facilities, supportive mentors, and endless opportunities to innovate and collaborate.",
        dep: "AI & Robotics Student",
         image: "/image/pic-2.png",
    },


    {
        id: 5,
        name: "Ben Andrew",
        text: "Every lecture feels like an opportunity to build something impactful. The collaboration between students and mentors here is truly unmatched.",
        dep: "Data Analytics Student",
        image: "/image/pic-4.jpeg",       
    },

    {
        id: 6,
        name: "Kella Mensah",
        text: "The blend of theory and real-world projects at increaseTech has prepared me for the global tech industry. I’ve learned to think critically and create solutions that matter.",
        dep: "Cloud Computing Student",
        image: "/image/o8.webp",
    },

    {
        id: 7,
        name: "Geogre Thompson",
        text: "What stands out the most is how much the lecturers care. They push you to think creatively, solve problems, and develop leadership skills that go beyond the classroom.",
        dep: "Information Systems Student",
       image: "/image/pic-3.png",
    },

    {
        id: 8,
        name: "Kelvin Adeyemi",
        text: "From robotics labs to coding challenges, increaseTech is more than a school it's a community where innovation thrives and every student’s potential is unlocked.",
        dep: "Robotics & Automation Student",
        image: "/image/0-.jpeg",
    },

    {
        id: 9,
        name: "Mary Mensah",
        text: "The blend of theory and real-world projects at increaseTech has prepared me for the global tech industry. I’ve learned to think critically and create solutions that matter.",
        dep: "Mechine Learning & Artficial intellegent",
        image: "/image/pic-6.jpg",
    },


];


function Testimonials() {

    const [index, setIndex] = useState(0);

    const nextSlide = () => {
        setIndex((prev) => (prev + 2 >= testimonial.length ? 0 : prev + 2));
    };


    const prevSlide = () => {
        setIndex((prev) => (prev - 2 < 0 ? testimonial.length - 2 : prev - 2))
    }

    const visibleTestimonial = testimonial.slice(index, index + 2);

    if (visibleTestimonial.length > 2) {
        visibleTestimonial.push(testimonial[0]);
    }




    return (
        <section name='testimonial' className='w-full flex flex-col px-8 py-20 gap-16 bg-gray-100 relative'>

            <div className="w-full flex justify-center items-center max-w-6xl relative">
                <button onClick={prevSlide} className='bg-blue-700 cursor-pointer text-white rounded-full shadow-lg p-3 hover:bg-blue-400 absolute left-0 transition-all duration-500 z-10'>
                    <ArrowLeft size={25} />
                </button>

                <div className="">

                </div>

                <div className="w-full flex gap-9  justify-center transition-transform duration-500 ease-in-out ">
                    {visibleTestimonial.map((t) => (
                        <div key={t.id} className=" bg-white rounded-2xl shadow-lg p-8 items-center justify-center flex-1 max-w-md mx-auto ">

                            <img src={t.image} className='w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-blue-800  outline-none' />
                            <p className='text-gray-600 mb-4 italic'>"{t.text}"</p>
                            <h3 className='font-semibold flex justify-center items-center text-blue-900'>{t.name}</h3>
                            <span className='text-sm text-gray-600 flex justify-center items-center'>{t.dep}</span>

                        </div>
                    ))}
                </div>

                <button onClick={nextSlide} className='bg-blue-700 cursor-pointer text-white rounded-full shadow-lg p-3 hover:bg-blue-400  absolute right-0 z-10 transition-transform  duration-500'>
                    <ArrowRight size={25} />
                </button>

            </div>

        </section>
    )
}

export default Testimonials
