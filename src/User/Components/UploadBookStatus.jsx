import React, { useEffect } from 'react'
import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { toast, ToastContainer } from 'react-toastify'
import { addBookAPI, generateBookAPI } from '../../services/allApi'
import useDebounce from '../../Hooks/useDebounce'



function UploadBookStatus() {


  const [bookDetails, setBookDetails] = useState({
    title: "", author: "",  imageURL: "", pages: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []
  })
  // console.log(bookDetails);


  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const debounceTitle =  useDebounce(bookDetails.title,500)


  useEffect(()=>{
    if(debounceTitle){
      console.log("Gemini api call");
      generateBookAbstarct()
    }
  },[debounceTitle])

  //generate Book abstract
const generateBookAbstarct = async ()=>{
  const result = await generateBookAPI(debounceTitle)
  console.log(result);
  setBookDetails({...bookDetails,abstract:result.data.content})
  
}


  //image upload
  const handleImageUpload = (e) => {
    const imgFile = e.target.files[0]
    const uploadBooksArray = bookDetails.uploadImages
    uploadBooksArray.push(imgFile)
    setBookDetails({ ...bookDetails, uploadImages: uploadBooksArray })
    const url = URL.createObjectURL(imgFile)
    setPreview(url)
    const demoPreviewList = previewList
    demoPreviewList.push(url)
    setPreviewList(demoPreviewList)
  }




  //resetform
  const handleResetForm = () => {
    setBookDetails({
      title: "", author: "", imageURL: "",pages: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []
    })
    setPreview("")
    setPreviewList([])
  }


// addBook
  const handleAddBook=async()=>{
    const {title,author,pages,imageURL,price,discountPrice,abstract,publisher,
      isbn,language,category,uploadImages}=bookDetails

      if(!title|| !author|| !pages|| !imageURL|| !price|| !discountPrice|| !abstract|| !publisher|| 
      !isbn|| !language|| !category|| uploadImages.length==0){
        toast.info("please fill the missing field")
    }else{
      // api call
      const reqBody=new FormData()
      for(let key in bookDetails){
        if(key !='uploadImages'){
          reqBody.append(key,bookDetails[key])
        }else{
          bookDetails.uploadImages.forEach(imgFile=>{
            reqBody.append("uploadImages",imgFile)
          })
        }
      } 
      const result =await addBookAPI(reqBody)
      console.log(result);
      if(result.status==201){
        toast.success("book uploaded")
      }else{
        toast.error(result.response)
      }
         handleResetForm() 
    }
  }





  return (
    <>

      <div className='p-10 my-20 mx-5 bg-gray-200'>
        <h1 className='text-center text-3xl font-medium'>Upload Book Details</h1>
        <div className='md:grid grid-cols-2 mt-10 w-full'>
          <div className='px-3'>
            <div className='mb-3'>
              <input value={bookDetails.title} onChange={e => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Book Title' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.author} onChange={e => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.imageURL} onChange={e => setBookDetails({ ...bookDetails, imageURL: e.target.value })} type="text" placeholder='Book Cover Image URL' className='w-full p-2 rounded bg-white' />
            </div>
            <div  className='mb-3'>
              <input value={bookDetails.pages} onChange={e => setBookDetails({ ...bookDetails, pages: e.target.value })} type="text" placeholder='Total Pages' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.price} onChange={e => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='Original Price' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input  value={bookDetails.discountPrice} onChange={e => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} type="text" placeholder='Discount Price' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <textarea value={bookDetails.abstract} onChange={e => setBookDetails({ ...bookDetails, abstract: e.target.value })}  type="text" placeholder='Abstract' rows={'5'} className='w-full p-2 rounded bg-white' />
            </div>
          </div>
          <div className='px-3'>
            <div className='mb-3'>
              <input value={bookDetails.publisher} onChange={e => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.isbn} onChange={e => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.language} onChange={e => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder='Language' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input value={bookDetails.category} onChange={e => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Category' className='w-full p-2 rounded bg-white' />
            </div>
            {/* upload book image */}
            <div className='mb-3 flex justify-center items-center mt-10 '>
              <label htmlFor="bookImages">
                <input type="file" id='bookImages' hidden onChange={e => { handleImageUpload(e) }} />
                <img src={preview ? preview : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROKPodXnR6tvE2pTB-ZZMgaD92iwzC9Hq9X7pvFI4v7w&s=10"} alt="book file not found" width={'200px'} height={'200px'} />
              </label>
            </div>

            {/* display uploaded images */}

            {
              preview &&
              <div className='flex justify-center items-center'>
                {
                  previewList?.map((imageURL, index) => (
                    <img key={`${imageURL}-${index}`} width={'70px'} height={'70px'} className='mx-2' src={imageURL} alt="book image not found" />
                  ))
                }
                {
                  previewList.length < 3 &&
                  <label htmlFor="bookUpload">
                    <input type="file" id='bookUpload' hidden onChange={e => { handleImageUpload(e) }} />
                    <FaPlus classNametext-3xl ms-2 />
                  </label>
                }
              </div>
            }



          </div>
        </div>

        {/* reset & add button */}
        <div className='flex md:justify-end justify-center w-full p-3 mt-8'>
          <button className='bg-gray-600 text-white py-2 px-3 rounded hover:text-gray-600 hover:bg-white' onClick={handleResetForm}>RESET</button>
          <button className='bg-blue-600 text-white py-2 px-3 rounded hover:text-blue-600 hover:bg-white ms-5' onClick={handleAddBook}>ADD BOOK DETAILS</button>
        </div>

        {/* toaster */}
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      </div>

    </>
  )
}

export default UploadBookStatus