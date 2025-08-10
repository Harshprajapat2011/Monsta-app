"use client"
// import { Sidebar } from "flowbite-react"
import Link from "next/link"
import React from "react"


export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white px-6 py-8">
      {/* Header */}
      <div className="mb-6 text-center" >
        <h1 className="text-4xl font-bold text-blue-800">My Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
            <Link href="/"> Home</Link> &gt; <span className="text-gray-800">My Dashboard</span></p>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-4 gap-6 text-center">
        {/* Sidebar */}
        <div className="col-span-1 space-y-4 text-[16px] font-medium">
            <ul className="space-y-2 cursor-pointer">
                <li className="border-b pb-2">My Dashboard</li>
                <li className="border-b pb-2">Orders</li>
                <li className="border-b pb-2">Addresses</li>
                <li className="border-b pb-2">My Profile</li>
                <li className="border-b pb-2" >
                    <Link href="/my-dashboard/change-password">
                    Change Password </Link></li>
                <li className="border-b pb-2">Logout</li>
                
            </ul>
          
        </div>

        {/* Main Dashboard Content */}
        <div className="col-span-3">
          <h2 className="text-xl font-bold mb-2">My Dashboard</h2>
          <p className="text-gray-700 leading-relaxed">
            From your account dashboard, you can easily check & view your <strong>recent orders</strong>,
            manage your <strong>shipping and billing addresses</strong>, and edit your password and account details.
          </p>
        </div>
      </div>
    </div>
  )
}


