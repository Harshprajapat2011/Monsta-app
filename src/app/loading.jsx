"use client"

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600 border-opacity-75 mb-4"></div>
      <p className="text-lg text-gray-700 font-medium">Loading, please wait...</p>
    </div>
  );
}