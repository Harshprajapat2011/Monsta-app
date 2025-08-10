"use client"
import React from 'react'

import Slider from "react-slick";
// import { Carousel } from "flowbite-react";

export default function Banner() {
  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
    
  
  return  (   
    <div>  
     <Slider {...settings}>
  

     <div className="max-w-[1320px] mx-auto mb-5">
   <img src="https://monsta-website.vercel.app/648e23d4-5e5d-4fd0-b0f7-856ee45c6629-1671388137.jpg"/>
     </div> 
     <div className="max-w-[1320px] mx-auto mb-5">
   <img src="https://monsta-website.vercel.app/648e23d4-5e5d-4fd0-b0f7-856ee45c6629-1671388137.jpg"/>
     </div> 
     <div className="max-w-[1320px] mx-auto mb-5">
   <img src="https://monsta-website.vercel.app/648e23d4-5e5d-4fd0-b0f7-856ee45c6629-1671388137.jpg"/>
     </div> 

     </Slider>
    </div>
  )
}
