'use client'
import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { FaChevronRight } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { cartDataList } from '../slice/cartSlice'
import { redirect } from 'next/navigation'
import { useRazorpay } from "react-razorpay";

export default function Checkout() {
  const {Razorpay}=useRazorpay()
  // const [paymentMethod, setPaymentMethod] = useState("")
   let dispetch = useDispatch()
   let [orderStatus,setOrderStatus]=useState(false)

  const cartData = useSelector((store) => store.cartStore.cart);
  const token = useSelector((store) => store.loginStore.token);
  //calculate totals
   let subtotal = cartData.reduce((total, item) => total + (item.product.productSalesPrice * item.qty),0);
    const totQty=cartData.reduce((total,item)=>total+(item.qty),0);
   const Shipping=0;      //free shipping
   const total=subtotal+Shipping;
   const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASEURL;

   //from state
  const [formData,setFormData]=useState({
    firstname:'',
    lastname:'',
    companyname:'',
    streetadd:'',
    apartment:'',
    city:'',
    state:'',
    pincode:'',
    phone:'',
    email:''
    
  });

  //Handle input changes
  const handleInputChanges=(e)=>{
     const { name, value } = e.target;
    let obj={...formData}
     obj[name]=value;
     setFormData(obj);

  };

  //Handle form submit
  const handleFormSubmit=async (e)=>{
    e.preventDefault();

    // const orderData={
    //     ...formData,
    //     orderDetails:{
    //         items:cartData.map(item=>({
    //             produtId:item.product._id,
    //             quantity:item.qty,
    //             price:item.product.productSalesPrice
    //         })),
    //         subtotal,
    //         Shipping,
    //         total
    //     }
    // };
    console.log('Order Data',formData);
      

    let myCart=cartData.map((item)=>{
        let obj={...item.product}
        obj['qty']=item.qty
        obj['color']=item.productColor
        return obj
    })
    let paymentMethod=e.target.payment.value
    let finalObj={
        ShippingAddress:formData,
        orderItems:myCart,
        paymentMethod,
        total,
        Shipping,
        orderQty:totQty

    }

    try{
        const response=await axios .post(
          ` ${apiBaseUrl}/order/order-save`,
           finalObj,
           {
            headers:{
                Authorization:`Bearer ${token}`,

            },

           }
        );
        if (response.data.status==1) {
         console.log(response.data.msg);
           dispetch(cartDataList({ cartData:[], imagePath:'' }))
           setOrderStatus(true)
}
        else{
          console.log(response.data);
           const options = {
      key: "rzp_test_WAft3lA6ly3OBc",
      amount: response.data.amount, // Amount in paise
      currency: "INR",
      name: "WsCube Tech",
      description: "Test Transaction",
      order_id: response.data.id, // Generate order_id on server
      handler: (response) => {
        // console.log(response);
         axios .post(
          ` ${apiBaseUrl}/order/verify-order`,
          response,
           {
            headers:{
                Authorization:`Bearer ${token}`,

            },

           }
        ).then((res)=>res.data)
        .then((fianlRes)=>{
          // console.log(fianlRes,"hell")
           if (fianlRes.status==1) {
        //  console.log(response.data.msg);
           dispetch(cartDataList({ cartData:[], imagePath:'' }))
           setOrderStatus(true)
}
        })
        // alert("Payment Successful!");
      },
      prefill: {
        name: "John Doe",
        email: "john.doe@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#F37254",
      },
    };

    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();
        }
    }
    catch(error){
        console.log('error updating quantity',error)
    }
   
}

useEffect(()=>{
if(orderStatus){
  redirect('/thanku-order')
}
},[orderStatus])

  return (
    <div>
        <div>
                <h1 className='text-[40px] font-extrabold font-serif text-center pt-6 pb-2'>CHECKOUT</h1>
            </div>
         <div className='border-b-2 max-w-full mx-auto flex justify-center items-center gap-2 text-xl py-2'>
        <Link href="/"><p className='hover:text-orange-400 cursor-pointer text-[18px]'>Home</p></Link>
        <FaChevronRight className='hover:text-orange-200 text-[18px]' />
        <p className='text-orange-400 text-[18px]'>Checkout</p>
     
    </div>
    <div className="p-6 md:p-10">
        <form onSubmit={handleFormSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
        {/* Billing Form */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Billing Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         
            <input name="firstname" placeholder="First Name *"
           onChange={handleInputChanges} value={formData.firstname} className="border p-2 rounded w-full" />
            <input name='lastname' placeholder="Last Name *" 
           onChange={handleInputChanges} value={formData.lastname} className="border p-2 rounded w-full" />
            <input name='companyname' placeholder="Company Name"
           onChange={handleInputChanges} value={formData.companyname} className="border p-2 rounded w-full md:col-span-2" />
            <input name='streetadd' placeholder="Street Address *"
           onChange={handleInputChanges} value={formData.streetadd} className="border p-2 rounded w-full md:col-span-2" />
            <input name='apartment' placeholder="Apartment, suite, unit etc. (optional)"
           onChange={handleInputChanges} value={formData.apartment} className="border p-2 rounded w-full md:col-span-2" />
            <input name='city'
           onChange={handleInputChanges} value={formData.city} placeholder="Town / City *" className="border p-2 rounded w-full" />
            <input name='state'
           onChange={handleInputChanges} value={formData.state} placeholder="State / County *" className="border p-2 rounded w-full" />
            <input name='pincode'
           onChange={handleInputChanges} value={formData.pincode} placeholder="Postcode / ZIP *" className="border p-2 rounded w-full" />
            <input name='phone'
           onChange={handleInputChanges} value={formData.phone} placeholder="Phone *" className="border p-2 rounded w-full" />
            <input name='email'
           onChange={handleInputChanges} value={formData.email} placeholder="Email Address *" className="border p-2 rounded w-full md:col-span-2" />
          </div>

          {/* Payment Method */}
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="2"
                
                 
                />
                <span>
                  Razorpay Online Payment
                  <br />
                  <span className="text-sm text-gray-600">Pay securely using Razorpay. We accept all major credit/debit cards, UPI, and net banking.</span>
                </span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="1"
                 
                />
                Cash On Delivery
              </label>
            </div>

          
          </div>
        </div>

        {/* Order Summary */}
        <div className="border p-4 rounded shadow-sm">
          <h2 className="text-xl font-bold mb-4">Your Order</h2>
          <div className="divide-y">
            {cartData.map((v, i) => (
              <div key={i} className="flex justify-between py-2 text-sm">
                <span>{v.product.productName} x {v.qty}</span>
                <span>Rs. {v.product.productSalesPrice}</span>
              </div>
             ))} 
            <div className="flex justify-between font-semibold py-2">
              <span>Subtotal</span>
              <span>Rs. {total}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold pt-2">
              <span>Total</span>
              <span>Rs. {total}</span>
            </div>
              <button className="mt-6 bg-[#c09578] w-[90%] mx-5 center text-white px-6 py-2 rounded hover:bg-[#a27e60]">
              PLACE ORDER
            </button>
        
          </div>
        </div>
      </div>
      </form>
    </div>
     </div>
  )
}
