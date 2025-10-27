import { Phone, Mail, MapPin, Home, Linkedin, Twitter, Instagram, ArrowRight } from 'lucide-react'
import React from 'react'

function ContactUs() {

    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        
        formData.append("access_key", "ec1f3f12-400a-4151-9853-f0ee1d619be8");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };

    return (
        <section
            name="contact"
            className="w-full grid md:grid-cols-2 gap-12 px-8 py-20 max-w-[90%] mx-auto bg-sky-50"
        >

            <div>
                <h3 className="font-semibold text-2xl flex items-center gap-2 mb-4">
                    Send us a Message <Mail className="w-8 h-8 text-blue-500" />
                </h3>
                <p className="text-gray-600 leading-relaxed">
                    Feel free to reach out through the contact form or find our contact information below.
                    Your feedback, questions, and suggestions are important to us as we strive to provide
                    exceptional service to our university community.
                </p>

                <div className="grid gap-4 mt-6 text-gray-700">
                    <div className="flex items-center gap-2"><Mail className=' text-blue-900' /> devincrease1@gmail.com</div>
                    <div className="flex items-center gap-2"><Phone className=' text-blue-900' /> +234-7043-9394-02</div>
                    <div className="flex items-center gap-2"><MapPin className=' text-blue-900' /> 77 Massachusetts Ave, Cambridge MA 02139</div>
                    <div className="flex items-center gap-2"><Home className=' text-blue-900' /> United States</div>

                    <div className="pt-6">
                        <h4 className="font-semibold mb-2">Connect with Us</h4>
                        <div className="flex gap-4">
                            <a href=""><Linkedin /></a>
                            <a href=""><Twitter /></a>
                            <a href=""><Instagram /></a>
                        </div>
                    </div>
                </div>
            </div>


            <div>
                <form className="grid gap-4 " onSubmit={onSubmit} >
                    <label>Your Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        className=" p-3 rounded-lg w-full  border-0 outline-none  bg-blue-100 resize-none"
                        required />

                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter your mobile"
                        className=" p-3 rounded-lg w-full  border-0 outline-none  bg-blue-100 resize-none"
                        required />

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className=" p-3 rounded-lg w-full  border-0 outline-none  bg-blue-100 resize-none"
                        required />


                    <label>Your Message</label>
                    <textarea
                        name="Message"
                        rows="5"
                        placeholder="Enter your message"
                        className=" p-3 rounded-lg w-full  border-0 outline-none  bg-blue-100 resize-none"
                        required ></textarea>

                    <button
                        type="submit"
                        className="mt-1 mx-auto flex items-center justify-center gap-2 
                         bg-blue-600 text-white py-4 px-6 text-sm 
                        rounded-full hover:bg-blue-700 transition-all cursor-pointer">
                        Submit Now <ArrowRight size={16} />
                    </button>
                </form>
                <span className="block text-center mt-6 text font-medium animate-pulse">{result}</span>

            </div>
        </section>
    )
}

export default ContactUs
