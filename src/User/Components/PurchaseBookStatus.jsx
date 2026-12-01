import React, { useEffect, useState } from 'react'
import { getUserPurchaseBookAPI } from '../../services/allApi'
import Books from '../Pages/Books'

function PurchaseBookStatus() {
  const[PurchaseBooks,setPurchaseBooks]= useState([])

const getUserBoughtBooks = async()=>{
  const result = await getUserPurchaseBookAPI()
  if(result.status == 200){
    setPurchaseBooks(result.data)
  }
}

useEffect(()=>{
  getUserBoughtBooks()
},[])

  return (
    <>
       <div className='p-10 my-15 shadow rounded'>
        {/* duplicate Uploaded books */}
    {PurchaseBooks.length>0? PurchaseBooks.map(book=>(
      <div className='p-5 rounded mt-4 bg-gray-100'>
          <div className='md:grid items-center grid-cols-[3fr_1fr]'>
            <div className='px-4'>
              <h1 className='text-2xl font-black'>{book.title}</h1>
              <h2 className='text-xl font-bold'>{book.author}</h2>
              <h3 className='text-lg text-blue-800 font-bold'>$ {book?.discountPrice}</h3>
              <p className='text-justify mt-5 '><span className='font-semibold'>Abstract</span>: {book.abstract}</p>
              {/* Status Images */}
              <div className='flex mt-3'>
                <img width={'160px'} height={'160px'} src="https://static.vecteezy.com/system/resources/previews/023/629/827/non_2x/web-button-icon-purchase-button-free-png.png" alt="Purchase" />
              </div>
            </div>
            <div className='px-4 mt-4 md:mt-0'>
              <img className='w-full' src={book.imageURL} alt="No-image" />
            </div>
          </div>    
        </div>
          )):<p> You Haven't Purchased Any Books yet !!!</p>}
      </div>
    </>
  )
}

export default PurchaseBookStatus
