"use client"
import Slider from "react-slick";
import React, { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Card } from "flowbite-react";
import { FaRegHeart } from "react-icons/fa";
import Image from "next/image";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from 'react-toastify';
import axios from "axios";


export default function SellProduct({ product, productPath }) {
    const SampleNextArrow = (props) => {
        const { onClick } = props;
        return (
            <div
                className="absolute -top-[71px] right-0 transform -translate-y-1/2 z-10 cursor-pointer p-2 bg-white rounded-full "
                onClick={onClick}
            >
                <FaChevronRight />
            </div>
        );
    };

    const SamplePrevArrow = (props) => {
        const { onClick } = props;
        return (
            <div
                className="absolute -top-[71px] me-2 right-5 transform -translate-y-1/2 z-10 cursor-pointer p-2 bg-white rounded-full "
                onClick={onClick}
            >
                <FaChevronLeft />
            </div>
        );
    };

    var settings = {
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 5,
        initialSlide: 0,
        arrows: true,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    centerPadding: 30,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    return (
        <div>
            <ToastContainer />
            <div className="max-w-[1120px] mx-auto py-8">
                <div className="py-[30px] text-[20px] font-bold ms-[10px]">Bestselling Products</div>

                <div className="max-w-[1280px] mx-auto my-10 overflow-visible" >
                    <div className="slider-container gap-2">
                        {Array.isArray(product) && product.length > 0 ? 
                            <Slider {...settings}>

                                {product.map((item, index) => {
                                    return (
                                        <div key={index}>
                                            <SliderProduct item={item} productPath={productPath} />
                                        </div>
                                    )
                                })}
                            </Slider>
                            :
                             <p className="text-gray-500">Your cart is empty.</p>
                        }
                    </div>

                </div>

                {/* <div className="grid grid-cols-4 gap-4 mx-auto pb-5 ">
          <Slider {...settings}>
          <div className="shadow-lg rounded-lg overflow-hidden ">
                  <figure>
                    <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg"/>
                  </figure>
                  <div className="bg-white py-4 text-center">
                  <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                  <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                  <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                  <div className="flex gap-4 justify-center py-3 items-center">
                    <div className="border bg-slate-100 p-[5px] cursor-pointer hover:bg-[#c09578]"><IoIosHeartEmpty/></div>
                    <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>
                 
                  </div>
                </div>
                </div>
        
             
                </Slider>
          </div> */}
            </div>
        </div>
    )
}


function SliderProduct({ item, productPath }) {
    let token=useSelector((store)=>store.loginStore.token)
    let [colorId,setColorID]=useState('')
    // console.log(colorId)
    let apiBaseUrl=process.env.NEXT_PUBLIC_API_BASEURL
    let addToCart=()=>{ 
        if(token!=""){
            let obj={
                
                colorId,
                product:{
                    id:_id,
                    productName, productImage,  productSalesPrice
                }
            }
            axios.post(`${apiBaseUrl}/cart/add-to-cart`,obj,{
                 headers:{
          Authorization:`Bearer ${token}`,
         
        },
            })
            .then((res)=>{
        console.log(res.data)
      })
    }
    else{
         toast.error("Please login first...");
    }}
    let { productName, productImage, productPrice, productSalesPrice, productSubSubCategory,productColor,_id} = item
    return (

        < Card
            className="max-w-[320px] mx-2 my-5 font-serif shadow-2xl border"
            renderImage={() => <Image width={370} height={250} src={productPath+productImage} alt="image 1" />
            }
        >
            <p className='text-center -space-y-10'>
                {productSubSubCategory.subsubCategoryName || ""}
            </p>
            <h5 className="text-[14px] text-center border-b-[1px] border-gray-100 pb-2 font-bold tracking-tight text-gray-900 dark:text-white">
                {productName}
            </h5>

            <div className='flex justify-center gap-2'>
                <p className='line-through font-sans text-gray-500'>
                    Rs.{productPrice}
                </p>
                <p className='text-[16px] font-sans font-semibold text-orange-400'>
                    Rs. {productSalesPrice}
                </p>
            </div>
            <div className="flex justify-center gap-2">
                {productColor.map((v,i)=>{
                    return(
                        <button 
                        // key={i}
                        // className={`btn border ${colorId === v._id ? 'btn-success' : 'btn-outline-secondary'}`}
                         className={`border ${colorId == v._id ? 'bg-green-600 text-white' : ''}`}
                          onClick={()=>setColorID(v._id)} key={i}>{v.colorName}</button>
                        // <input type="radio" value={v}/>
                    )
                })}
            </div>


            <div className='flex justify-center gap-2 items-center'>
                <p className="cursor-pointer w-8 h-8 font-bold bg-gray-100 py-2 px-2 hover:bg-orange-300">
                    <FaRegHeart />
                </p>

                <p className=' cursor-pointer h-8 bg-gray-100 py-2 px-1  hover:bg-orange-300' onClick={addToCart}>
                    Add To Cart
                </p>
            </div>
        </Card >
    )
}

