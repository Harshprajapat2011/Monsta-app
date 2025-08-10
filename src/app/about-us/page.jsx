 "use client"
import Link from 'next/link'
import React from 'react'
import { FaChevronRight } from 'react-icons/fa'
import CustomerReview from '../commponet/CustomerReview'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"

export default function aboutus() {
  return (
    <div className='border-b-2 mb-5'>
      
      <div className="container mx-auto px-4 py-10">
      {/* Header */}
      <div>
        <h1 className='text-[40px] font-extrabold font-serif text-center pt-6 pb-2'>About-Us</h1>
      </div>

      <div className='  max-w-full mx-auto flex justify-center items-center gap-2 text-xl py-2'>
        <Link href={"/"}> <p className='hover:text-orange-400 cursor-pointer text-[18px]'>Home</p></Link>
        <FaChevronRight className='hover:text-orange-200 cursor-pointer text-[18px]' />
        <p className='text-orange-400 cursor-pointer text-[18px]'> About-Us</p>
      </div>

      {/* Hero Image */}
      <div className="mb-8 border-t-[1px] pt-[20px] my-[20px]">
        <img
          src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/983cc349-1718-4290-b7cd-c8eb20459536-1671213069.jpg" 
          alt="About Us"
          className="w-full max-h-[450px] object-cover rounded"
        />
      </div>

      {/* Welcome Text */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h3 className="text-2xl font-semibold mb-4">Welcome To Monsta!</h3>
        <p className="text-gray-600">
          Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat...
        </p>
        <p className="italic text-orange-500 mt-4 ">
          "There are many variations of passages of Lorem Ipsum available..."
        </p>
      </div>

      {/* Why Choose Us */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-semibold">Why Chose Us?</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-12">
        <div>
          <div className="text-3xl mb-2">😊</div>
          <h4 className="font-bold mb-1">Creative Design</h4>
          <p className="text-gray-600 text-sm">
            Est malesuada sodales eget orci cras scelerisque, porta ut purus at et aliquet.
          </p>
        </div>
        <div>
          <div className="text-3xl mb-2">💰</div>
          <h4 className="font-bold mb-1">100% Money Back Guarantee</h4>
          <p className="text-gray-600 text-sm">
            Est malesuada sodales eget orci cras scelerisque, porta ut purus at et aliquet.
          </p>
        </div>
        <div>
          <div className="text-3xl mb-2">🛠️</div>
          <h4 className="font-bold mb-1">Online Support 24/7</h4>
          <p className="text-gray-600 text-sm">
            Est malesuada sodales eget orci cras scelerisque, porta ut purus at et aliquet.
          </p>
        </div>
      </div>

      {/* Bottom 3 Columns Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div>
          <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/dbfbc372-1550-40ef-a372-19566e1776b2-1671213170.jpg" alt="What We Do" className="w-full h-52 object-cover rounded mb-3" />
          <h4 className="font-semibold mb-1">What We Do?</h4>
          <p className="text-gray-600 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
        </div>
        <div>
          <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/0eb1dffc-23c4-4a66-bb02-f5028e3658d3-1671213170.jpg" alt="Our Mission" className="w-full h-52 object-cover rounded mb-3" />
          <h4 className="font-semibold mb-1">Our Mission</h4>
          <p className="text-gray-600 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
        </div>
        <div>
          <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/028a3c98-0fb9-4fc0-8e7c-0076d254de41-1671213170.jpg" alt="History of Us" className="w-full h-52 object-cover rounded mb-3" />
          <h4 className="font-semibold mb-1">History Of Us</h4>
          <p className="text-gray-600 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
        </div>
      </div>
    </div>
    <CustomerReview/>
    </div>
   
  )
}
