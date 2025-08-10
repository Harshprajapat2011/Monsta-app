"use client"
// import Image from "next/image";
import { FaGlobeAsia } from "react-icons/fa";
import styles from "./page.module.css";
import { IoIosHeartEmpty } from "react-icons/io";
import { SiTicktick } from "react-icons/si";
import { IoMdTime } from "react-icons/io";
import React, { useEffect, useState } from "react";
import Banner from "./commponet/Banner";
import CustomerReview from "./commponet/CustomerReview";

import Chairproduct from "./commponet/Chairproduct";
import Banner2 from "./commponet/Banner2";
import SellProduct from "./commponet/SellProduct";
import CompanyService from "./commponet/CompanyService";
import Newsteller from "./commponet/Newsteller";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"
import TabPage from "./commponet/TabPage";
import { apiBaseUrl } from "../../config";
import axios from "axios";
// import Slider from "react-slick";

export default function Home() {
  //product sell
  let [productPath,setProductPath]=useState('')
  let [product,setProduct]=useState([])

  let productHandle=()=>{
     axios.get(`${apiBaseUrl}/home/bestselling-product`)
     .then((res)=>res.data)
     .then((finalres)=>{
      console.log(finalres)
      setProduct(finalres.productList)
      setProductPath(finalres.staticPath)
     })

  }
  
 useEffect(()=>{
  //  console.log("Fetching once");
   productHandle()
 },[])


  return (
    <>
   
    <Banner/>
 <Chairproduct/>
   <TabPage/>

  <Banner2/>
<SellProduct  product={product} productPath={productPath} />

<CompanyService/>

<CustomerReview/>
    <Newsteller/>
    </>
  );
}
