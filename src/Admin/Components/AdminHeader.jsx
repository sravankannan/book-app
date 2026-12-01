import React, { useContext } from 'react'
import { FaPowerOff } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { routeGuardContext } from '../../ContextAPI/RouteGuard';


function AdminHeader() {

  const navigate = useNavigate()
const{role,setRole,authorisedUser,setAuthorisedUser} = useContext(routeGuardContext)

const logOut =()=>{
  sessionStorage.clear()
  setAuthorisedUser(false)
  navigate('/')
}
  
  return (
    <>
      {/*Header top  */}
      <div className='flex justify-between items-center p-3 md:px-20'>
        {/* Logo */}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="https://static.vecteezy.com/system/resources/thumbnails/042/713/031/small/education-book-3d-graphic-illustration-png.png" alt="logo" />
          <h1 className='text-2xl font-bold ms-2'>BOOK-STORE</h1>
        </div>
        {/* Logout */}
        <button onClick={logOut} className='flex items-center px-2 py-2 bg-black text-white rounded border border-black hover:bg-white
         hover:text-black gap-2'>Logout <FaPowerOff className='me-2' />
        </button>

      </div>
      {/* Header Marquee */}
      <div className='w-full p-3 bg-black text-white'>
        <marquee >Welcome Admin, Your all set to manage and monitor the system,Lets's get into work!!</marquee>
      </div>

    </>
  )
}

export default AdminHeader
