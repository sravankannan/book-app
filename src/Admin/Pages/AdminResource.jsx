import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'
import { getAllBooksAPI, getAllUsersAPI, updateStatusAPI } from '../../services/allApi'
import axiosInstance from '../../api/axiosInstance'

function AdminResource() {

  const [currentTab, setCurrentTab] = useState(1)
  const [allBooks, setAllBooks] = useState([])
  const [allUsers, setAllUsers] = useState([])

const getAllBooks= async ()=>{
  const  result = await getAllBooksAPI()
  if(result.status == 200){
    setAllBooks(result.data)
  }
}
const getAllUsers = async ()=>{
  const result = await getAllUsersAPI()
  if(result.status == 200){
    setAllUsers(result.data)
  }
}

// console.log(allUsers);
// console.log(allBooks);



useEffect(()=>{
  if(currentTab==2){
    getAllUsers()
  }else{
    getAllBooks()
  }
},[currentTab])


const updateBooks = async(id)=>{
  const result = await updateStatusAPI(id)
  if(result.status== 200){
    getAllBooks()
  }
}


  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl font-bold text-center mb-10'> All Resources </h1>
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p onClick={() => setCurrentTab(1)} className={currentTab == 1  ? "p-4 border-gray-500 border-t border-r rounded cursor-pointer"  : "p-4 border-gray-200 border-b rounded cursor-pointer"} > Books </p>
            <p onClick={() => setCurrentTab(2)} className={currentTab == 2 ? "p-4 border-gray-500 border-t border-r rounded cursor-pointer" : "p-4 border-gray-200 border-b rounded cursor-pointer"}> Users </p>
          </div>
       {/* duplicate according to books */}
          {currentTab == 1 &&   
            <div className='md:grid grid-cols-4 w-full my-5'>
               {allBooks.length >0 ? allBooks.map(book=>
               ( <div className='shadow rounded p-3 m-4 md:my-0'>
                <img width={'100%'}  height={'300px'}  src={book.imageURL}  alt='book'/>
                <div className='flex flex-col justify-center items-center mt-4'>
                  <h2 className='text-blue-700 font-bold text-xl'>{book.author}</h2>
                  <h3 className='text-lg'> {book.title} </h3>
                  <p className='font-bold text-red-500'>{book.discountprice}</p>
               {book.status!="approved" ?   <button   onClick={() => updateBooks(book._id)} className='bg-green-600 text-white p-2 mt-2 w-full'> APPROVE </button>
               :
                  <img width={'50%'} src="https://pngimg.com/uploads/approved/small/approved_PNG36.png" alt="check mark icon" />}
                </div>
              </div>
               )):<p className='text-red-500'>No Books yet !!!</p>}
            </div>
          }
          {/* duplicate according to users */}
          {currentTab == 2 &&
          <div className='md:grid grid-cols-3 w-full my-5'>
            {allUsers.length>0?allUsers.map(user=>
            (<div className='rounded bg-gray-200 p-2 m-2'>
              <p className='text-red-500 font-bold text-md'>  ID : {user._id}</p>
              <div className='flex mt-3 items-center'>
          <img  width={'80px'} height={'80px'} style={{ borderRadius: '50%' }} src={user.profilePic==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":user?.profilePic.startsWith("https://lh3.googleusercontent.com/")?user.profilePic:`${axiosInstance.defaults.baseURL}/uploads/${user?.profilePic}`} alt="user" />
                <div className='flex flex-col ml-3 w-full'>
                  <h4 className='text-blue-400 font-bold text-md'> {user.username} </h4>
                  <p className='text-xs'> {user.email} </p>
                </div>
              </div>
            </div>)):<p>No Users registered!!!</p>}
          </div>
          }
        </div>
      </div>
    </>
  )
}

export default AdminResource
