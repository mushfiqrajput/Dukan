import React from 'react'
import { Search } from "lucide-react";

function Header() {
  return (
    <div className="flex items-center pl-8 h-14 border-b border-gray-300 text-xl ">
      
      {/* Left side: Title + Help */}
      <div className="flex items-center">
        <p>Payouts</p>
        <div className="flex items-center pl-4 text-xs">
          <img src="/src/assets/question.png" className="h-5" alt="help" />
          <p className="pl-2">How it works</p>
        </div>
      </div>

      {/* Middle: Search Bar */}
      <div className="relative flex-1 max-w-md mx-40">
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 border bg-gray-200 h-9"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
      </div>

      {/* Right side: Items */}
      <div className="flex ml-auto space-x-3 items-center cursor-pointer  mr-4">
        <div className='rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center'><img src="/src/assets/message.png" alt="message" /></div>
        <div className='rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center'><img src="/src/assets/down.png" alt="" /></div>
      </div>
    </div>
  )
}

export default Header
