
import Link from 'next/link';
import React from 'react'

export default function ProductListgPage() {
    return (
      <div className="min-h-screen px-6 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-center mb-2">Product Listing</h1>
          <div className="text-sm flex justify-center space-x-2 text-gray-600">
            <span className='hover:text-orange-500'><Link href={'/'}>Home</Link></span>
            <span>&gt;</span>
            <span className="text-orange-500">Product Listing</span>
          </div>
        </div>
  
        {/* Main Content */}
        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <aside className="w-64 space-y-6">
            <h1 className='text-2xl font-bold'>Categories</h1>
            {/* Category Filter */}
            <div className='border overflow-y-scroll h-52'>
            <h2 className="font-semibold mb-2">Tables</h2>
              <ul className="space-y-2 ">
                <li><input type="checkbox" /> <span>1 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>2 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>3 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>3 Seater Sofa</span></li>
                
              </ul>
              <h2 className="font-semibold mb-2">Living Storage</h2>
              <ul className="space-y-2 ">
                <li><input type="checkbox" /> <span>1 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>2 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>3 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>3 Seater Sofa</span></li>
                
              </ul>
              <h2 className="font-semibold mb-2">Mirrors</h2>
              <ul className="space-y-2 ">
                <li><input type="checkbox" /> <span>Wodden Mirrors</span></li>
               
                
              </ul>
              <h2 className="font-semibold mb-2">Sofa Cum Bed</h2>
              <ul className="space-y-2 ">
                <li><input type="checkbox" /> <span>Wooden Sofa Cum Bed</span></li>
               
                
              </ul>
              <h2 className="font-semibold mb-2">Sofa Sets</h2>
              <ul className="space-y-2 ">
                <li><input type="checkbox" /> <span>1 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>2 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>3 Seater Sofa</span></li>
                <li><input type="checkbox" /> <span>3 Seater Sofa</span></li>
                
              </ul>
            </div>
  
            {/* Material Filter */}
            <div>
              <h2 className="font-semibold mb-2">Material</h2>
              <ul className="space-y-2 overflow-y-scroll h-52">
                <li><input type="checkbox" /> <span>Sheesham Wood</span></li>
                <li><input type="checkbox" /> <span>Teak Wood</span></li>
                <li><input type="checkbox" /> <span>Rose Wood</span></li>
              </ul>
            </div>
  
            {/* Color Filter */}
            <div>
              <h2 className="font-semibold mb-2">Color</h2>
              <ul className="space-y-2 overflow-y-scroll h-52">
                <li><input type="checkbox" /> <span>Burnt Amber</span></li>
                <li><input type="checkbox" /> <span>Golden Teak</span></li>
              </ul>
            </div>
  
            {/* Price Filter */}
            <div>
              <h2 className="font-semibold mb-2">Filter By Price</h2>
              <input type="range" min="0" max="200000" className="w-full" />
              <div className="text-sm mt-2">₹0 - ₹2,00,000</div>
              <button className="mt-2 bg-black text-white px-4 py-1 rounded">Filter</button>
            </div>
          </aside>
  
          {/* Product Grid */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="flex justify-end items-center mb-6">
              <div>Sort By:</div>
              <select className="border p-2">
                <option>Sort by</option>
                <option>Price Low to High</option>
                <option>Price High to Low</option>
              </select>
              <div>Showing 1-1 of 1 results</div>
            </div>
  
            {/* Product Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
                <img
                  src="https://monsta-website.vercel.app/1617829052195Caroline%20Study%20Tables__.jpg" // ✅ Yeh image tum public folder me daal dena
                  alt="Product"
                  className="w-full h-48 object-cover mb-4"
                />
                <h3 className="text-center text-lg font-medium mb-1">Sitara and Folk Tables</h3>
                <p className="text-center text-sm text-gray-500 mb-2">Tristik Seat</p>
                <div className="flex justify-center gap-2 mb-4">
                  <span className="line-through text-gray-400">₹10,000</span>
                  <span className="text-orange-500 font-bold">₹8,000</span>
                </div>
                <button className="w-full bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }