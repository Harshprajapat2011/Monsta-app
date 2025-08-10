"use client"
import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { FaChevronRight, FaGoogle } from 'react-icons/fa'
import { apiBaseUrl } from '../../../config'
import { redirect } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { loginData } from '../slice/loginSlice'
import { useRouter } from 'next/router'
import { toast, ToastContainer } from 'react-toastify'
import { getAuth, signInWithPopup } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
import App from 'next/app'
import { app } from '@/fireBaseConfig'



export default function Loginpage() {
  let dispatch = useDispatch()
  let [otpStatus, setOtpStatus] = useState(false)
  let [regiSucsess, setRegiSucsess] = useState(false)
  let [loginSucsess, setLoginSucsess] = useState(false)


  let loginUser = (e) => {
    e.preventDefault()
    let email = e.target.email.value
    let password = e.target.password.value

    let obj = {
      email, password
    }
    axios.post(`${process.env.NEXT_PUBLIC_API_BASEURL}/user/login-check`, obj)
      .then((res) => {
        console.log(res.data.userData)
        if (res.data.status) {
          let obj = res.data.userData
          let finalObj = {
            user: obj,
            token: res.data.token
          }
          dispatch(loginData(finalObj))
          toast.success("Login successful!");
          setTimeout(() => {
            setLoginSucsess(true)
          }, 1000)
        }
        else {
          toast.error("Invalid credentials");
        }


      })
  }

  let formRegister = (e) => {
    e.preventDefault()

    let formValue = new FormData(e.target)
    if (otpStatus) {
      axios.post(`${process.env.NEXT_PUBLIC_API_BASEURL}/user/check-otp`, formValue)
        .then((res) => {
          console.log(res.data.status)
          setTimeout(() => {
            setRegiSucsess(true)
          }, 1000)






        })
    }
    else {
      axios.post(`${process.env.NEXT_PUBLIC_API_BASEURL}/user/register`, formValue)
        .then((res) => {
          if (res.data.status) {
            setOtpStatus(true)
          }
        })
    }

  }

  useEffect(() => {
    if (regiSucsess) {
      redirect("/thanks")
    }

  }, [regiSucsess])


  useEffect(() => {
    if (loginSucsess) {
      redirect("/my-dashboard")
    }

  }, [loginSucsess])

  const provider = new GoogleAuthProvider();
  const auth = getAuth(app);
  let googleSignup = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        // The signed-in user info.
        const user = result.user;
      //  console.log(user)
        let userObj={
           userEmail:user.email,
          userNumber:user.phoneNumber  ?? '',
          userStatus:true
        }
        axios.post(`${process.env.NEXT_PUBLIC_API_BASEURL}/user/login-google`, userObj)
        .then((res)=>res.data)
         .then((finalRes)=>{
          if(finalRes.status){
            let obj=finalRes.userData
            let finalObj={
              user:obj,
              token:finalRes.token
            }
            dispatch(loginData(finalObj))
            setLoginSucsess(true)
          }
         })
        // IdP data available using getAdditionalUserInfo(result)
        // ...
      }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
      });
  }
  return (
    <div>
      <div>
        <ToastContainer />
        <h1 className='text-[40px] font-extrabold font-serif text-center pt-6 pb-2'>My Account</h1>
      </div>

      <div className='border-b-2  max-w-full mx-auto flex justify-center items-center gap-2 text-xl py-2'>
        <Link href={"/"}> <p className='hover:text-orange-400 cursor-pointer text-[18px]'>Home</p></Link>
        <FaChevronRight className='hover:text-orange-200 cursor-pointer text-[18px]' />
        <p className='text-orange-400 cursor-pointer text-[18px]'> My Account</p>
      </div>
      <div className=" bg-white px-4 py-8 sm:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          {/* Login Form */}
          <div>
            <h2 className="text-[25px] font-serif font-semibold mb-6">Login</h2>
            <div className="border rounded-lg p-6 space-y-6">
              <form onSubmit={loginUser}>
                <div>

                  <label className="block font-medium mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Email Address"
                    name='email'
                    className="w-full border px-4 py-3 rounded-md focus:outline-none focus:ring focus:ring-neutral-300"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    placeholder="Password"
                    name='password'
                    autoComplete="current-password"
                    className="w-full border px-4 py-3 rounded-md focus:outline-none focus:ring focus:ring-neutral-300"
                  />
                </div>
                <Link href="#" className="text-sm text-[#c69c81] hover:underline">
                  Lost your password?
                </Link>
                <div className='flex justify-end'>
                  <button type='submit' className="bg-[#e0a27b] text-white font-bold px-6 py-2 rounded-full ">
                    LOGIN
                  </button>
                </div>
                <div className='flex justify-center  w-[98%] rounded-full p-[10px] mt-2 bg-[#e0a27b]'>
                  <button type='button' className='flex items-center text-white ' onClick={googleSignup} ><FaGoogle className='me-3' />Sign with Google</button>
                </div>
              </form>

            </div>
          </div>

          {/* Register Form */}
          <div>
            <h2 className="text-[25px] font-serif font-semibold mb-6">Register</h2>
            <div className="border rounded-lg p-6 space-y-6">
              <form onSubmit={formRegister}>
                <div>

                  <label className="block font-medium mb-1">
                    Email address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name='email'
                    placeholder="Email Address"
                    className="w-full border px-4 py-3 rounded-md focus:outline-none focus:ring focus:ring-neutral-300"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name='password'
                    placeholder="Password"
                    autoComplete="new-password"
                    className="w-full border px-4 py-3 rounded-md focus:outline-none focus:ring focus:ring-neutral-300"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">
                    Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name='number'
                    placeholder="Number"
                    className="w-full border px-4 py-3 rounded-md focus:outline-none focus:ring focus:ring-neutral-300"
                  />
                </div>
                {otpStatus && <div>
                  <label className="block font-medium mb-1">
                    OTPStatus <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name='otp'
                    placeholder="OtpStatus fill"
                    className="w-full border px-4 py-3 rounded-md focus:outline-none focus:ring focus:ring-neutral-300"
                  />
                </div>}


                <div className='flex justify-end'>
                  <button type='submit' className="bg-[#e6aa85] text-white font-bold px-6 py-2 mt-3 rounded-full ">
                    {otpStatus ? 'OTP CHECK' : "REGISTER"}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
