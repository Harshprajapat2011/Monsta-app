 "use client"
import Link from 'next/link'
import React from 'react'

export default function Thanks() {
  return (
    <div>
        <div className="min-h-screen bg-gradient-to-r from-orange-100 to-pink-100 flex items-center justify-center py-11">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">
        <div className="text-green-500 text-6xl mb-4">✅</div>
        <h1 className="text-3xl font-bold font-serif text-gray-800 mb-2">Thank You!</h1>
        <p className="text-gray-600 text-lg">
          Your registration was successful.
        </p>
        <p className="text-gray-600 mt-2">You can now log in and start using your account.</p>
        <Link
          href="/login-register"
          className="inline-block mt-6 bg-[#e0a27b] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#d28f6a] transition"
        >
          Go to Login
        </Link>
      </div>
    </div>
    </div>
  )
}

