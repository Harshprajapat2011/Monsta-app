import React from 'react'

export default function Newsteller() {
  return (
    <div>
        <div className="bg-[#f8f9f9] py-8">
  <div className="max-w-[1000px] mx-auto text-center">
    <h1 className="text-[25px] font-bold py-3">Our Newsletter</h1>
    <h1 className="text-[17px] text-[#5a5a5a] py-3">Get E-mail updates about our latest shop and special offers.</h1>
    <div><form className="flex max-w-[800px] mx-auto  py-3 justify-center">
      <input type="search" placeholder="Email Address.. " className="border-[1px] bg-[#f8f9f9] max-w-[500px] p-[10px_20px]"/>
      <button className="border-[2px] p-[10px_30px] text-white bg-[#c09578] font-bold rounded-2xl">Subscribe</button>
      </form></div>
  </div>
</div>
    </div>
  )
}
