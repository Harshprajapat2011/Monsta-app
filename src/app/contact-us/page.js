 "use client"
import Link from 'next/link'
import React from 'react'
import { FaChevronRight, FaEnvelopeOpenText, FaPhoneAlt } from 'react-icons/fa'
import { PiAddressBookFill } from "react-icons/pi"

export default function contactus() {
  return (
    <div>
         <div>
        <h1 className='text-[40px] font-extrabold font-serif text-center pt-6 pb-2'>Contact Us</h1>
      </div>

      <div className='border-b-2  max-w-full mx-auto flex justify-center items-center gap-2 text-xl py-2'>
        <Link href={"/"}> <p className='hover:text-orange-400 cursor-pointer text-[18px]'>Home</p></Link>
        <FaChevronRight className='hover:text-orange-200 cursor-pointer text-[18px]' />
        <p className='text-orange-400 cursor-pointer text-[18px]'> Contact Us</p>
      </div>



  <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d894.4074018111028!2d73.03011190115431!3d26.27368202824414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1746461793643!5m2!1sen!2sin" className='w-[900px] h-[450px] shadow mx-auto my-10 ' ></iframe>

  <div className="w-[1120px] mx-auto px-4 py-10 border-b-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Column - Contact Info */}
        <div>
          <h2 className="text-2xl font-extrabold  mb-6 font-">Contact Us</h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex items-start gap-2 border-t-2 py-2">
              <span><PiAddressBookFill /></span>
              <p><strong>Address:</strong> Claritas est etiam processus dynamicus</p>
            </div>
            <div className="flex items-start gap-2 border-t-2 py-2">
              <span><FaPhoneAlt /></span>
              <p>9781234560</p>
            </div>
            <div className="flex items-start gap-2 border-t-2 py-2">
              <span><FaEnvelopeOpenText /></span>
              <p>furniture@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div>
          <h2 className="text-2xl font-extrabold  mb-6">Tell Us Your Question</h2>
          <form className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Your Name (required)</label>
              <input type="text" placeholder="Name *"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Your Email (required)</label>
              <input type="email" placeholder="Email *"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Your Mobile Number (required)</label>
              <input type="tel" placeholder="Mobile Number *"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Subject</label>
              <input type="text" placeholder="Subject *"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Your Message</label>
              <textarea placeholder="Message *"
                className="w-full border border-gray-300 px-4 py-2 rounded h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
    </div>
  )
}
