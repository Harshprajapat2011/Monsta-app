import Link from 'next/link';
import React from 'react'

export default function Whislistpage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">My Wishlist</h1>
    
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
            <div className="w-4 h-4" />
            <span className='hover:text-orange-400:'><Link href={"/"}>Home</Link></span>
            <span>&gt;</span>
            <span className="text-orange-500">My Wishlist</span>
          </div>
         {/* <div className='border-b border-t w-full'> */}
          <div className="w-64 h-64 flex items-center justify-center mb-6 ">
            <img
              src="/whislist-img.png" //  isme / ye public ko represnt kar rahi h or fir img name
              alt="Empty Wishlist"
              className="object-contain"
            />
          </div>
    
          <p className="text-gray-500">Your wishlist is empty!</p>
        </div>
        // </div>
        
      );
}
