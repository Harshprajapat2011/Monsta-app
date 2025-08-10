import React from 'react'
import { FaGlobeAsia } from 'react-icons/fa'
import { IoMdTime } from 'react-icons/io'
import { SiTicktick } from 'react-icons/si'

export default function CompanyService() {
  return (
    <div>
        <div className=" bg-[#f8f9f9] p-[70px_0px_50px]">
  <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 max-w-[1100px]  mx-auto  gap-6">
    <div className="text-center ">
      <div className="border-[2px] w-[80px] h-[80px] rounded-[50%] p-[28px_28px] ms-[40%]"><FaGlobeAsia className="text-[20px]"/></div>
      <h1 className="text-[18px] py-[10px]">Free Shipping</h1>
      <p className="text-[#5a5a5a] text-[13px]">Free Shipping on all order</p>
    </div>
    <div className="text-center ">
      <div className="border-[2px] w-[80px] h-[80px] rounded-[50%] p-[28px_28px] ms-[40%]"><SiTicktick className="text-[20px]"/></div>
      <h1 className="text-[18px] py-[10px]">Money Return</h1>
      <p className="text-[#5a5a5a] text-[13px]">Back guarantee under 7days</p>
    </div>
    <div className="text-center ">
      <div className="border-[2px] w-[80px] h-[80px] rounded-[50%] p-[28px_28px] ms-[40%]"><IoMdTime  className="text-[20px]"/></div>
      <h1 className="text-[18px] py-[10px]">Online Support</h1>
      <p className="text-[#5a5a5a] text-[13px]">Support online 24 hours a day</p>
    </div>
  </div>
</div>
    </div>
  )
}
