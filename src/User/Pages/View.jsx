import React, { useEffect } from 'react'
import Header from '../Components/Header'
import { FaEye,FaCamera } from "react-icons/fa";
import { Link, useParams } from 'react-router-dom';
import { IoMdArrowRoundBack } from "react-icons/io";
import Footer from '../../Components/Footer';
import { useState } from 'react';
import { buyBookAPI, viewUserBookAPI } from '../../services/allApi';
import axiosInstance from '../../api/axiosInstance';
import {loadStripe} from '@stripe/stripe-js';



function View() {

 const [viewBook, setViewBook] = useState({})
 const[modal,setModal ] = useState(false)
  
  const { id } = useParams()

  const viewBookDetails = async (id) => {
    const result = await viewUserBookAPI(id)
    if (result.status == 200) {
      setViewBook(result.data)
    }
  }

  useEffect(() => {
    viewBookDetails(id)
  }, [id])


const makePayment = async()=>{
    //load stripe
    const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PK);
    //console.log(stripe)
    //api call
    const result = await buyBookAPI(id)
    console.log(result)
    const {checkout}=result.data
    window.location.href=checkout
  }




  return (
    <>
      <Header />
      <div className='md:m-10 m-5'>
        <div className='border p-5 shadow-2xl border-gray-200'>
          {viewBook?._id  ? 
          <div className='md:grid grid-cols-4 gap-x-10'>
            {/* Image */}
            <div className='col-span-1'>
              <img className='w-full' src={viewBook.imageURL} alt="book" />
            </div>
            {/* Book Details */}
            <div className='col-span-3'>
              <div className='flex justify-between mt-5 md:mt-0'>
                <h3 className='text-2xl font-bold'>Title : {viewBook.title}</h3>
                <button onClick={()=>setModal(true)} className='text-gray-400'><FaEye /></button>
              </div>
              <h2 className=' font-bold text-xl my-5'>author :{viewBook.author}</h2>
              <div className='md:grid grid-cols-3 gap-5 my-10'>
                <p className='font-bold'>Publisher : {viewBook.publisher}</p>
                <p className='font-bold'>Language:{ viewBook.language}</p>
                <p className='font-bold'>No. of Pages: {viewBook.pages}</p>
                <p className='font-bold'>Category: {viewBook.category}</p>
                <p className='font-bold'>ISBN: {viewBook.isbn}</p>
                <p className='font-bold'>Original Price: {viewBook.price}</p>
                <p className='font-bold'>Seller: {viewBook.sellerMail}</p>
              </div>
              <div className='md:my-10 my-4'>
                <h4 className='font-bold text-lg'>Abstract : {viewBook.abstract}</h4>
              </div>
              <div className='flex justify-end'>
             <Link to={'/books'} className='bg-blue-900 text-white p-2  flex items-center ms-4 rounded'> <IoMdArrowRoundBack className='me-3' /> Back</Link>
             <button onClick={makePayment} className='bg-green-700 text-white p-2  ms-4 rounded  '>Buy $ {viewBook.discountPrice}</button>
              </div>
            </div>
          </div> : <p className='font-bold text-center text-red-600 text-lg mb-8'> There is Nothing to view here..</p>}
        </div>
        {/* Modal */}
        {modal &&     <div className='relative z-10 overflow-y-auto' onClick={()=>setModal(false)}>
        <div className="bg-gray-500/75 fixed inset-0">
          <div className="flex justify-center items-center min-h-screen">
            <div className="bg-white rounded-2xl md:w-250 w-100">
              {/* modal title */}
              <div className="bg-black text-white p-3">
                <h3>Book Images</h3>
              </div>
              {/* modal body */}
              <div className="relative p-5">
                <p className="text-blue-500 flex items-center"> <FaCamera className='me-2'/> Camera clicks of the book </p>
                <div className="md:flex flex-wrap my-4">
                  {/* duplicate image */}
                 {
                  viewBook?.uploadImages.length>0?
                  viewBook?.uploadImages?.map(filename=>(
                    <img className='md:w-75 w-25 md:me-2 md:mt:0' src={`${axiosInstance.defaults.baseURL}/uploads/${filename}`} alt='book'/>
                  ))
                  :
                  <div className='my-5 font-semibold '>Images are not Available !!!</div>
                 }
                </div>
              </div>
            </div>
          </div>
        </div>
        </div> 
        }
      </div>
      <Footer/>
    </>
  )
}

export default View
