import React from 'react'
import SidebarCard from './SidebarCard'
function Sidebar() {
  const menuItems = [
    { name: "Home", src: "src/assets/home.png" },
    { name: "Order", src: "src/assets/clipboard.png" },
    { name: "Products", src: "src/assets/windows.png" },
    { name: "Delivery", src: "src/assets/delivery.png" },
    { name: "Marketing", src: "src/assets/megaphone.png" },
    { name: "Analytics", src: "src/assets/data-analytics.png" },
    { name: "Payout", src: "src/assets/payout.png" },
    { name: "Discount", src: "src/assets/discount.png" },
    { name: "Audience", src: "src/assets/customer.png" },
    { name: "Apperance", src: "src/assets/color-palette.png" },
    { name: "Plugins", src: "src/assets/puzzle-piece-plugin.png" },

  ]
  return (
    <div className="hidden sm:flex flex-col font-poppins w-56 bg-[rgb(30,38,64)] h-screen">
    {/* Profile */}
    <div className="flex pt-4 pl-3 pb-7">
      <img className="rounded w-12 " src="/src/assets/mushfiq.jpeg" alt="my profile" />
      <div className="px-3 text-white">
        <p>Mushfiq</p>
        <p><u>Visit store</u></p>
      </div>
      <img className="h-6 pl-8 mt-2 invert " src="/src/assets/arroow.png" alt="arrow img" />
    </div>
  
    {/* Menu items */}
    {menuItems.map((item) => (
      <SidebarCard key={item.name} name={item.name} src={item.src} />
    ))}
  
    {/* Wallet (stick to bottom) */}
    <div className="mt-auto items-center bg-gray-700/50 h-12 w-[197px] mx-3 mb-4 rounded-lg flex">
      <img src="/src/assets/wallet.png" className="h-6 invert px-3 " alt="wallet" />
      <div className="text-white text-sm">
        <p>Available Credits</p>
        <p>222.10</p>
      </div>
    </div>
  </div>
  
  )
}

export default Sidebar
