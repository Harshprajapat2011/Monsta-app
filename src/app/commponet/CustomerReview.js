"use client"
import React from 'react'
import Slider from "react-slick";

export default function CustomerReview() {
  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div>
        <div className="bg-white py-10">
  <h1 className="lg:text-[30px] text-[35px] max-w-[500px] mx-auto text-center font-semibold">What Our Custumers Say ?</h1>
  <Slider {...settings}>
      <div>
        <h3 className="max-w-[900px] mx-auto text-[#817272] py-5">These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</h3>
        <div className="max-w-[150px]  mx-auto  ps-[20px] ">
        <figure className="">
          <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/c6381687-5a5e-4914-9373-9cbec4937be6-1670161604.jpg"/>
        </figure>
     
        <h3 className="py-1">KATHY YOUNG</h3>
        <h3 className="text-[13px] text-[#5a5a5a] py-1">CEO of SunPark</h3>
        <ul className="flex text-[#c09578] py-1 ms-4 items-center">
          <li>⭐</li>
          <li>⭐</li>
          <li>⭐</li>
        </ul>
        </div>
      </div>
      <div>
      <h3 className="max-w-[900px] mx-auto text-[#817272] py-5">These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</h3>
        <div className="max-w-[150px]  mx-auto ps-[20px] ">
        <figure className="">
          <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/c6381687-5a5e-4914-9373-9cbec4937be6-1670161604.jpg"/>
        </figure>
     
        <h3 className="py-1">KATHY YOUNG</h3>
        <h3 className="text-[13px] text-[#5a5a5a] py-1">CEO of SunPark</h3>
        <ul className="flex text-[#c09578] py-1 ms-4">
          <li>⭐</li>
          <li>⭐</li>
          <li>⭐</li>
        </ul>
        </div>
      </div>
      <div>
      <h3 className="max-w-[900px] mx-auto text-[#817272] py-5">These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</h3>
        <div className="max-w-[150px]  mx-auto  ps-[20px]">
        <figure className="">
          <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/c6381687-5a5e-4914-9373-9cbec4937be6-1670161604.jpg"/>
        </figure>
     
        <h3 className="py-1">KATHY YOUNG</h3>
        <h3 className="text-[13px] text-[#5a5a5a] py-1">CEO of SunPark</h3>
        <ul className="flex text-[#c09578] py-1 ms-4">
          <li>⭐</li>
          <li>⭐</li>
          <li>⭐</li>
        </ul>
        </div>
      </div>
     
  
    </Slider>
</div>
    </div>
  )
}
