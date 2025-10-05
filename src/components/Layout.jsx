import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import { Search } from 'lucide-react'
import Transaction from './Transaction'
function Layout() {
  return (
    <div className="flex h-screen  ">
      {/* Sidebar */}
      <Sidebar />

      {/* Right Section (Header + Main stacked) */}
      <div className="flex-1 flex flex-col">
        <Header />

        {/* Main content stays beneath the Header */}
        <main className="flex-1 pt-4 pl-10 bg-gray-50 overflow-auto ">
  <div className="flex items-center space-x-6 justify-between">
    {/* Heading */}
    <h1 className="text-xl font-semibold">Overview</h1>

    {/* Dropdown-like Box */}
    <div className="border h-12 w-[120px] flex items-center justify-center rounded-md cursor-pointer">
      <span className="mr-2 text-sm">This Month</span>
      <img src="/src/assets/down.png" className="h-4" alt="dropdown" />
    </div>
  </div>  
  <div className='grid md:grid-cols-3  mt-4 gap-6 '>
      <div className='h-39 w-120 bg-[rgb(20,110,180)] hover:bg-blue-700 rounded-md text-white'>
       <div className='flex mt-6  ml-4'>
         <p>Next Payout</p> 
        <img src="/src/assets/question.png" className='h-6 w-6 invert ml-2' alt="" />
        </div>
        <div className=' font-bold flex justify-around mt-4 items-center mr-10'>
          <h1 className='text-3xl'>₹ 2,312.23</h1>
         <u className=''> <a href="">23 orders</a></u>
          
        </div>
        <div className='flex mt-8 justify-around items-center bg-blue-900/70 h-8'>
          <p>Next Payout date:</p>
          <p>Today, 4:30</p>
        </div>
      </div>



      <div className='h-[120px]  rounded-md shadow-md' >
        <div className='flex p-4 items-center'>
          <p>Amount Pending</p>
        <img src="/src/assets/question.png" className='pl-2' alt="question" />
        </div>
        <div className=' font-bold flex justify-around items-center mr-10 '>
          <h1 className='text-3xl'>₹ 92,312.23</h1>
         <u className='text-[rgb(20,110,180)] text-xs'> <a href="">23 orders</a></u>
        </div>
      </div>


      <div className='h-[120px]  rounded-md shadow-md' >
        <div className='flex p-4 items-center'>
          <p>Amount Processed</p>
        <img src="/src/assets/question.png" className='pl-2' alt="question" />
        </div>
        <div className=' font-bold  ml-7 '>
          <h1 className='text-3xl'>₹ 23,92,312.23</h1>
       
        </div>
      </div>

  </div>

  <div>
  
    <div className='mt-10 text-xl font-bold'>
        <p className=''>Transaction | This Month</p>
    </div>

    <div className='flex mt-6 text-xs '>
      <div className='text-gray-500 flex justify-center items-center rounded-full h-8 w-24 bg-gray-200'>Payouts(22)</div>
      <div className='ml-4 h-8 w-24 bg-[rgb(20,110,180)] text-white flex items-center justify-center rounded-full'>Refunds(6)</div>
    </div>
  
  </div>

    <div className='flex justify-between mt-8  '>
    <div className="relative flex-1 max-w-md ml-6 ">
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 border  h-11"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
      </div>
      <div className='flex  mr-10 '>
        <div className='flex h-10 w-24 items-center justify-center border'><span>Sort</span> <img className='h-4 pl-3' src="/src/assets/sort.png" alt="" /></div>
        <div className='flex h-10 w-10 ml-4 items-center justify-center border'> <img className='h-4' src="/src/assets/apps.png" alt="" /></div>
      </div>
    </div>
    <Transaction></Transaction>
</main>

      </div>
    </div>
  )
}

export default Layout
