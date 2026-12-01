import  { useEffect, useState } from 'react'
import { getUserBookAPI, removeUserBooksAPI } from '../../services/allApi'

function BookStatus() {

  const [uploadBooks,setUploadBooks]=useState([])


  const getUserUploadBooks = async()=>{
    const result =  await getUserBookAPI()

    if(result.status==200){
      setUploadBooks(result.data)
    }
  }

  const deleteBook = async(id)=>{
    const result = await removeUserBooksAPI(id)
    if(result.status == 200){
      getUserUploadBooks()
    }
  }
  
  useEffect(()=>{
    getUserUploadBooks()
  },[])

 

  
  return (
    <>
      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate Uploaded books */}
        {uploadBooks.length>0?uploadBooks.map(book=>(
        <div key={book._id} className='p-5 rounded mt-4 bg-gray-100'>
          <div className='md:grid items-center grid-cols-[3fr_1fr]'>
            <div className='px-4'>
              <h1 className='text-2xl font-black'>{book.title}</h1>
              <h2 className='text-xl font-bold'>{book.author}</h2>
              <h3 className='text-lg text-blue-800 font-bold'>$ {book?.discountPrice}</h3>
              <p className='text-justify mt-5 '><span className='font-semibold'>Abstract</span>: {book.abstract}</p>
              {/* Status Images */}
              <div className='flex mt-3'>
                {
                  book.status=='pending'?
                <img width={'150px'} height={'70px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbl2mPLHdyWweMIw-DCGDv2hV3HVGUmBsNl6ToMGc_mMO5dPKVWNCrbfM&s=10" alt="pending" />
                :
                book.status == 'approved'?
                <img width={'140px'} height={'70px'} src="https://pngimg.com/uploads/approved/small/approved_PNG36.png" alt="approved" />
                :
                <img width={'150px'} height={'140px'} src=" https://png.pngtree.com/png-vector/20250801/ourmid/pngtree-distressed-red-sold-out-stamp-with-stars-png-image_16958308.webp" alt="sold" />
}
              </div>
            </div>
            <div className='px-4 mt-4 md:mt-0'>
              <img className='w-full' src={book.imageURL} alt="No-image" />
              <div className='mt-4 flex justify-center'>
                <button onClick={()=>deleteBook(book._id)} className='bg-red-600 text-white p-2 rounded'>Delete</button>
              </div>
            </div>
          </div>
        </div>
        )):<p>Nothing to Display...you haven't uploaded any books yet!!</p>}
      </div>
    </>
  )
}

export default BookStatus
