import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedin, FaTelegram, FaTwitter, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <div>
          <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 max-w-[1120px] mx-auto px-3 '>
            <div>
               <h1 className='text-[20px] font-bold py-3'>Contact Us</h1>
               <ul>
                <li className='text-[14px] py-1'>Address: Claritas est etiam processus dynamicus</li>
                <li className='text-[14px] py-1'>Phone: 9781234560</li>
                <li className='text-[14px] py-1'>Email: furniture@gmail.com</li>
             
               </ul>
               <div >
                <ul className='flex items-center cursor-pointer gap-1'>
                <li className='border p-[10px] rounded-[50%] '> <FaFacebookF  /></li>
                <li className='border p-[10px] rounded-[50%]'> <FaInstagram /></li>
                <li className='border p-[10px] rounded-[50%]'> <FaYoutube /></li>
                <li className='border p-[10px] rounded-[50%]'> <FaYoutube /></li>
                <li className='border p-[10px] rounded-[50%]'> <FaLinkedin /></li>
                <li className='border p-[10px] rounded-[50%]'> <FaTelegram /></li>
                </ul>
              
               </div>
            </div>
            <div>
               <h1 className='text-[20px] font-bold py-3'>Information</h1>
               <ul>
                <li className='text-[14px] py-1 cursor-pointer hover:text-[#c09578]'>About Us</li>
                <li className='text-[14px] py-1 cursor-pointer hover:text-[#c09578]'>Contact Us</li>
                <li className='text-[14px] py-1 cursor-pointer hover:text-[#c09578]'>Frequently Questions</li>
             
               </ul>
              </div>

              <div>
               <h1 className='text-[20px] font-bold py-3'>My Account</h1>
               <ul>
                <li className='text-[14px] py-1 cursor-pointer hover:text-[#c09578]'>My Dashboard</li>
                <li className='text-[14px] py-1 cursor-pointer hover:text-[#c09578]'>Wishlist</li>
                <li className='cursor-pointer hover:text-[#c09578] text-[14px] py-1'>Cart</li>
                <li className='cursor-pointer hover:text-[#c09578] text-[14px] py-1'>Checkout</li>
             
               </ul>
              </div>
              <div>
              <h1 className='text-[20px] font-bold py-3'>Top Rated Products</h1>
              <div className='flex border-b-[1px] py-2 gap-2'>
                <figure className='w-[120px]'><img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617989633213Winona%20Mirror__.jpg'/></figure>
                <div>
                    <h2 className='text-[14px] py-1'>Wooden Mirrors</h2>
                    <h1 className='font-bold py-1'>Winona Mirror</h1>
                    <p className="py-3"><span className="line-through text-[13px]">Rs.2,000</span> <span className="text-[#c09578]">Rs.1,500</span></p>
                </div>
              </div>

              <div className='flex  py-2 gap-2'>
                <figure className='w-[120px]'><img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828789760Rex%20Console%20Table__.jpg'/></figure>
                <div>
                    <h2 className='text-[14px] py-1'>Console Table</h2>
                    <h1 className='font-bold py-1'>Rex Console Table</h1>
                    <p className="py-3"><span className="line-through text-[13px]">Rs.3,000</span> <span className="text-[#c09578]">Rs.2,200</span></p>
                </div>
              </div>
                  
                
                </div>
              
          </div>

          <div className='border-y-2'>
            <div className='max-w-[800px]  mx-auto '>
                <ul className='flex gap-7 justify-center py-5'>
                    <li className='cursor-pointer hover:text-[#c09578]'>Home</li>
                    <li className='cursor-pointer hover:text-[#c09578]'>Online Store</li>
                    <li className='cursor-pointer hover:text-[#c09578]'>Privacy Policy</li>
                    <li className='cursor-pointer hover:text-[#c09578]'>Terms Of Use</li>
                </ul>
            </div>
          </div>
          <div>
            <div className='w-[400px] text-center mx-auto py-3'>
            All Rights Reserved By Furniture | © 2025
            <div className='w-[300px] mx-auto pt-2 flex justify-center'><img src='https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/papyel2.png'/></div>
            </div>
          </div>

    </div>
  )
}
