import React from 'react'
import { Link } from 'react-router-dom'


function PaymentSuccess() {
  return (
    <>
    <div className='min-h-screen bg-gray-200 flex items-center justify-center p-4'>
      <div  className='relative bg-gray-50 w-full  max-w-[495px] min-h-[475px] rounded-2xl shadow-2xl flex flex-col items-center px-6 py-10 overflow-hidden'>
        <div className='relative z-10  flex items-center justify-center shadow-lg'>
          <img src="https://assets-v2.lottiefiles.com/a/0fec3d74-5606-11ef-8b0e-4ff82aa28e0f/SbuCh7VADR.gif" className='w-30 h-30' alt="" />
        </div>
       <h1 className='text-center text-green-800 text-3xl font-bold mt-6'>Payment Successfull!</h1>
        <p className=" text-center text-gray-400 text-sm  mt-2 ">
          Your transaction was completed successfully.
         <br /> Thank you for your purchase!
        </p>
         <Link to="/" className="relative z-10 mt-6 bg-[#4bc456] hover:bg-green-600 text-white font-bold px-5 py-3 rounded-md shadow-lg transition duration-300">
          Continue
        </Link>
      </div>
    </div>
    </>
  )
}

export default PaymentSuccess
