"use client"

import React, { useState } from "react";
import { IoIosHeartEmpty } from "react-icons/io";



export default function TabPage() {
  let [featured, setFeatured] = useState(0)

  let pageDetail = () => {
    if (featured == 0) {
      return (
        <>
          <div className="max-w-[1120px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto text-center gap-4 py-6">
            <div className="shadow-lg rounded-lg overflow-hidden ">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>


            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span>  <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>

            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>

            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>

            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>

            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>
          </div>
        </>
      )
    }
    else if (featured == 1) {
      return (
        <>
          <div className="max-w-[1120px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto text-center gap-4 py-6">
            <div className="shadow-lg rounded-lg overflow-hidden ">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>


            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span>  <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>

            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>






          </div>
        </>
      )
    }
    else {
      return (
        <>
          <div className="max-w-[1120px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto text-center gap-4 py-6">
            <div className="shadow-lg rounded-lg overflow-hidden ">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span> <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>


            <div className="shadow-lg rounded-lg overflow-hidden">
              <figure>
                <img src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" />
              </figure>
              <div className="bg-white py-4">
                <p className="text-[#5a5a5a] text-[13px]">Side and End Tables</p>
                <p className="border-b-2 w-[80%] mx-auto font-bold">Isaac Chest of Drawer</p>
                <h1 className="py-3 "><span className="line-through text-[13px]">Rs.32,000</span>  <span className="text-[#c09578]">Rs.25.000</span></h1>
                <div className="flex gap-4 justify-center py-3 items-center">
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578]"><IoIosHeartEmpty /></div>
                  <div className="border bg-slate-100 p-[5px] cursor-pointer  hover:bg-[#c09578] hover:text-white">Add To Cart</div>

                </div>
              </div>
            </div>
          </div>
        </>
      )
    }
  }

  return (
    <div>
      <div>
        <div className="w-[500px] flex mx-auto py-[30px]">
          <div className="w-[50px] border "></div>
          <div className={`border p-[10px_20px] text-[20px] font-bold ${(featured == 0) ? 'text-[#c09578] border-[#c09578]' : 'text-black border-black'}  cursor-pointer`} onClick={() => setFeatured(0)}>Featured</div>
          <div className={`border p-[10px_20px] text-[20px] font-bold cursor-pointer ${(featured == 1) ? 'text-[#c09578] border-[#c09578]' : 'text-black border-black'}`}
            onClick={() => setFeatured(1)}>New Arrivals</div>
          <div className={`border p-[10px_20px] text-[20px] font-bold cursor-pointer ${(featured == 2) ? 'text-[#c09578] border-[#c09578]' : 'text-black border-black'}`}
            onClick={() => setFeatured(2)}>Onsale</div>
          <div className=""></div>
        </div>

        {pageDetail()}
      </div>
    </div>
  )
}
