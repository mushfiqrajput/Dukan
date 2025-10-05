import React from 'react'

function SidebarCard({name,src}) {
  return (
    <div className=" h-12 p-2  flex items-center cursor-pointer hover:bg-gray-700/50 flex hover:text-white text-gray-200 font-poppins"> 
      <img src={src} className="h-5 ml-4 invert" alt="" />
      <p className="pl-4">{name}</p>
    </div>
  )
}

export default SidebarCard
