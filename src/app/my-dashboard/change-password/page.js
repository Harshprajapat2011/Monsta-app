
"use client";
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { redirect } from 'next/dist/server/api-utils';
import { toast, ToastContainer } from 'react-toastify';
import { useRouter } from 'next/navigation';

export default function ChangePassword() {
  const router = useRouter();

   let [chngpw,setChngpw]=useState(false)
  let token=useSelector((store)=>store.loginStore.token)


  let passwordSave=(e)=>{
      e.preventDefault();
      let obj={
         currentPassword: e.target.currentPassword.value,
         newPassword: e.target.newPassword.value
      }

      axios.post(`${process.env.NEXT_PUBLIC_API_BASEURL}/user/change-password`,obj,{
        headers:{
          Authorization:`Bearer ${token}`,
         
        },
      })
      .then((res)=>{
        console.log(res.data)
         toast.success("Password change successfully!");
          setTimeout(()=>{
            setChngpw(true)
          },1000)
        
      })
      
  }

   useEffect(()=>{
      if(chngpw){
        router.push("/my-dashboard");
      }
  
    },[chngpw])
  return (
    <div >
       <ToastContainer />
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-4 py-10">
  <form  class="w-full max-w-md bg-white p-8 rounded-lg shadow" onSubmit={passwordSave}>
    <h2 class="text-2xl font-bold text-center mb-6 text-blue-800">Change Password</h2>

    <div class="mb-4">
      <label class="block mb-1 text-sm font-medium text-gray-700">Current Password</label>
      <input
        type="text"
        name="currentPassword"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter current password"
      />
    </div>

    <div class="mb-4">
      <label class="block mb-1 text-sm font-medium text-gray-700">New Password</label>
      <input
        type="password"
        name="newPassword"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter new password"
      />
    </div>

    <div class="mb-6">
      <label class="block mb-1 text-sm font-medium text-gray-700">Confirm New Password</label>
      <input
        type="password"
        name="confirmPassword"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Re-enter new password"
      />
    </div>

    <button
      type="submit"
      class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
    >
      Change Password
    </button>
  </form>
</div>

    </div>
  )
}
