import React from 'react'
import { Link } from 'react-router-dom'


function PaymentFailed() {
  return (
    <>
       <div className='min-h-screen bg-gray-200 flex items-center justify-center p-4'>
      <div  className='relative bg-gray-50 w-full  max-w-[495px] min-h-[475px] rounded-2xl shadow-2xl flex flex-col items-center px-6 py-10 overflow-hidden'>
        <div className='relative z-10  flex items-center justify-center shadow-lg'>
          <img src="https://assets-v2.lottiefiles.com/a/6a1f0bce-1178-11ee-a807-ebab7337127e/5rsPIZBogk.gif" className='w-30 h-30' alt="" />
        </div>
       <h1 className='text-center text-red-600 text-3xl font-bold mt-6'>Payment Failed !!!</h1>
        <p className=" text-center text-gray-400 text-sm  mt-2 ">
        Hey ,Seems Like There was  Something Went Wrong.
         <br /> Please Try Later !!!
        </p>
         <Link to="" className="relative z-10 mt-6 bg-red-600  text-white font-bold px-5 py-3 rounded-md shadow-lg ">
          Retry
        </Link>
      </div>
    </div>
    </>
  )
}

export default PaymentFailed
