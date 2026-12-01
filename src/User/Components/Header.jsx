import React, { useContext, useEffect, useState } from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { FaPowerOff } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { FaBars } from "react-icons/fa6";
import axiosInstance from '../../api/axiosInstance';
import { toast, ToastContainer } from 'react-toastify';
import { routeGuardContext } from '../../ContextAPI/RouteGuard';

function Header() {

  const[toggle,setToggle]=useState(false)
  const[dropDown,SetDropDown]=useState(false)
  const[token,setToken]=useState("")
  const[dp,setDp]=useState("")
  const[userId,setUserId]= useState("")
  const{role,setRole,authorisedUser,setAuthorisedUser} =useContext(routeGuardContext)
  const navigate = useNavigate()


const logOut =()=>{
  sessionStorage.clear()
  setAuthorisedUser(false)
  setToggle(false)
  setToken("")
  setDp("")
  SetDropDown(false)
  navigate('/')
}



  useEffect(()=>{
    if(sessionStorage.getItem("token" ) && sessionStorage.getItem("user")){
  const userToken = sessionStorage.getItem("token")
  const user=JSON.parse(sessionStorage.getItem("user"))
  setToken(userToken)
  setDp(user.profilePic)
  setUserId(user._id)
  
    }

  },[token])

  return (
    <div>
      <div>
        {/* Header top part */}
        <div className="grid grid-cols-3 p-3 bg-gray-400">
          {/* Logo */}
          <div className="flex items-center ms-10">
            <img width={'60px'} height={'60px'} src="https://static.vecteezy.com/system/resources/thumbnails/042/713/031/small/education-book-3d-graphic-illustration-png.png" alt="logo" />
            <h1 className='text-2xl font-bold ms-2 md:hidden'>Book-Store</h1>
          </div>
          {/* Title */}
        <div className="md:flex justify-center items-center hidden">
          <h1 className='text-3xl font-bold'>Book Store</h1>
        </div>
        {/* Login */}
        <div className="md:flex items-center justify-end hidden">
          <FaInstagram className='me-4' />
             <FaTwitter className='me-3' />
          <FaFacebookSquare className='me-3' />
               {/* Login Link /profile icon block */}
               {!token? <Link to={'/login'} className='border border-black rounded px-3 py-1
                ms-3 flex items-center hover:bg-black hover:text-white'> <FaUser className='me-1' /> Login
               </Link>
               :
               <div>
                {/* Profile Icon */}
                <button onClick={()=>SetDropDown(!dropDown)} className='shadow-sm rounded-3xl ms-5 p-1 hover:bg-grey-100 '>
                  <img width={'40px'} height={'40px'}  style={{ borderRadius: '50%' }}  src={dp==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":dp.startsWith('https://lh3.googleusercontent.com/') ? dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`}  alt=" profile" />
                </button>
                {/* Dropdown Menu */}
                { dropDown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
                {/* Profile Link */}
                <Link to={`/profile/${userId}`} className='flex items-center text-grey-600 text-sm px-3 py-2'><FaGear className='me-1'/>Profile</Link>
                {/* LogOut btn */}
                <button onClick={handleLogout} className='flex items-center text-grey-600 text-sm px-3 py-2'>
                  <FaPowerOff  className='me-1'/> LogOut </button>
                </div>}
               </div> }
        </div>
        </div>
        {/*navigation part*/}
        <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>
         {/*menu&login @ small screen */}
          <div className="flex justify-between items-center text-2xl pb-2 md:pb-0 md:hidden">
            <button onClick={()=>setToggle(!toggle)}><FaBars/></button>
             {/*login link/profile icon block */}

             {!token? <Link to={'/login'} className='border border-black rounded px-3 py-1
                ms-3 flex items-center hover:bg-black hover:text-white'> <FaUser className='me-1' />
               </Link>
               :
               <div>
                {/* Profile Icon */}
                <button className='shadow-sm rounded ms-5 p-1 hover:bg-grey-100 '>
                  <img width={'90px'} height={'60px'}  style={{ borderRadius: '50%' }}   src={dp==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":dp.startsWith("https://lh3.googleusercontent.com/")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`}  alt=" profile" />
                </button>
                {/* Dropdown Menu */}
                { dropDown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
                {/* Profile Link */}
                <Link to={`/profile/${userId}`} className='flex items-center text-grey-600 text-sm px-3 py-2'><FaGear className='me-1'/>Profile</Link>
                {/* LogOut btn */}
                <button onClick={logOut} className='flex items-center text-grey-600 text-sm px-3 py-2'>
                  <FaPowerOff  className='me-1'/> LogOut </button>
                </div>}
               </div> }

          </div>
          <ul className={toggle?'flex flex-col':'md:flex hidden'}>
            <li><Link to={'/'} className='md:mx-4 mt-2 md:mt-0'>HOME</Link></li>
            <li><Link to={'/books'} className='md:mx-4 mt-2 md:mt-0'>BOOKS</Link></li>
            <li><Link to={'/contact'} className='md:mx-4 mt-2 md:mt-0'>CONTACT</Link></li>
          </ul>
        </nav>

      </div>
      {/* toaster */}
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  )
}

export default Header