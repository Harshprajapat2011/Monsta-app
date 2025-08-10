import React from 'react'

export default function Chairproduct() {
  return (
    <div>
        <div className="border-b-2">
            <div className="max-w-[1120px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-4 mx-auto ">
              <div className=" w-[100%] h-[300px] relative overflow-hidden">
              <img src="https://monsta-website.vercel.app/124ad5ba-005d-4b47-a707-a9a87033833a-1670180400.webp"
               className=" object-cover transition-transform duration-500 hover:scale-[1.2]"/>
                 <div className="absolute top-3 left-3  ">
                  <p className="text-[17px] font-semibold">Design Creative </p>
                  <p className="text-[22px] font-bold">Chair Collection</p>
                 </div>
              </div>
              <div className=" w-[100%] h-[300px] relative overflow-hidden">
              <img src="https://monsta-website.vercel.app/0d588bec-d9a0-4645-8e7a-b49ef67b34be-1670180400.webp"
               className=" object-cover transition-transform duration-500 hover:scale-[1.2]"/>
                 <div className="absolute top-3 left-3  ">
                  <p className="text-[17px] font-semibold">Bestselling Product </p>
                  <p className="text-[22px] font-bold">Chair Collection</p>
                 </div>
              </div>
              <div className=" w-[100%] h-[300px] relative overflow-hidden">
              <img src="https://monsta-website.vercel.app/124ad5ba-005d-4b47-a707-a9a87033833a-1670180400.webp"
               className=" object-cover transition-transform duration-500 hover:scale-[1.2]"/>
                 <div className="absolute top-3 left-3  ">
                  <p className="text-[17px] font-semibold">Onsale Product </p>
                  <p className="text-[22px] font-bold">Chair Collection</p>
                 </div>
              </div>
              </div>
            </div>
    </div>
  )
}

