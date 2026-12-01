import React, { useEffect, useState } from 'react'
import { FaPen } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import axiosInstance from '../../api/axiosInstance';
import { ToastContainer } from 'react-toastify/unstyled';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { userUpdateAPI } from '../../services/allApi';





function Edit() {
  const [offCanvas, setoffCanvas] = useState(false)
  const [userDetails, setUserDetails] = useState({
    username: "", password: "", cPassword: "",profilePic: "",  bio: "", role: "", id: ""

  })

  const [existinPicture, setExistingPicture] = useState("")
  const[preview,setPreview]=useState("")
  const[imgType,setImgType]=useState(false)
  const[passwordMatch,setpasswordMatch]=useState(true)
  const navigate=useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({ ...userDetails, username: user.username, bio: user.bio, role: user.role, id: user._id })
      setExistingPicture(user.profilePic)
    }
  }, [])  

  // console.log(userDetails);
  // console.log(existinPicture);
  
  const handleFileUpload=(e)=>{
    console.log(e.target.files[0]);
    const imgFile= e.target.files[0]
    if(imgFile.type.startsWith('image/')){
      setUserDetails({...userDetails,profilePic:e.target.files[0]})
      const url=URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImgType(true)
    }else{
      setImgType(false)
    }
    
  }

  const checkPassword=(data)=>{
    setUserDetails({...userDetails,cPassword:data})
    userDetails.password == data?setpasswordMatch(true):setpasswordMatch(false)
  }
  
  //resetform
  const handleResetForm=()=>{
    const user =JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({...userDetails,username:user.username,bio:user.bio,role:user.role,id:user._id,password:"",cPassword:"",profilePic:""})
    setExistingPicture(user.profilePic)
    setPreview("")
    setImgType(false)
    setpasswordMatch(true)
    
  }

  //updateProfile
 const handleUpdateProfile = async()=>{
  const {username,password,cPassword,profilePic,bio,role,id}=userDetails
  if(!username || !password || !cPassword || !bio){
    toast.info("please fill missing fields")
  }else if(passwordMatch){
    const reqBody = new FormData()
    for(let key in userDetails){
      if(key != "profilePic"){
        reqBody.append(key,userDetails[key])
      }else{
        preview?reqBody.append("profilePic",profilePic):reqBody.append("profilePic",existinPicture)
      }
    }
    // api call
    const result = await userUpdateAPI(id,reqBody) 
    console.log(result);
    if(result.status == 200){
    toast.success("user profile updated")
    setTimeout(()=>{
      sessionStorage.clear()
      navigate('/login')
    },2500)
    }
    
  }
 }


  return (
    <>
      <button onClick={() => setoffCanvas(true)} className='bg-black text-white p-2 flex items-center rounded border hover:bg-white hover:text-black'> <FaPen className='me-2' />Edit
      </button>
      {offCanvas && <div>
        <div className='fixed inset-0  bg-gray-500/75 w-full h-full'></div>
        <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
          {/* Head */}
          <div className='bg-black text-white px-3 py-4 flex justify-between text-2xl'>
            <h1 >Update User Profile</h1>
            <ImCross onClick={() => setoffCanvas(false)} />
          </div>
          <div className='flex justify-center items-center flex-col my-5'>
            {/* Edit Picture */}
            <label htmlFor="userprofile">
              <input type="file" id="userprofile" hidden onChange={e=>handleFileUpload(e)} />
              {
                existinPicture == "" ?
                  <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52 ' src={preview?preview:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2XHmxROgOWcYHKaEW2-hBs09sUbpH-9kZarUft67BeA&s=10"} alt="user" />
                  :
                  existinPicture.startsWith("https://lh3.googleusercontent.com/") ?
                    <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52 ' src={preview?preview:existinPicture} alt="user" />
                    :
                    <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52 ' src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existinPicture}`} alt="user" />
              }
              <button className='bg-black text-white px-3 py-2 rounded z-53 fixed' style={{ marginLeft: '70px', marginTop: '-35px' }}><FaPen />  </button>
            </label>
          {!imgType && <div className='mt-5 text-red-600 text-sm'>*Only accept image file</div>}
            {/* username */}  
            <div className='mt-10 mb-3 w-full px-5'>
              <input type="text" value={userDetails.username}   onChange={e => setUserDetails({...userDetails, username: e.target.value})} placeholder='username' className='w-full border border-gray-300 p-2' />
            </div>
            {/* New Password */}  
            <div className='mb-3 w-full px-5'>
              <input type="password" value={userDetails.password} onChange={e=>setUserDetails({...userDetails,password:e.target.value})} placeholder='New Password' className='w-full border border-gray-300 rounded p-2' />
            </div>
            {/* Confirm Password */}   
            <div className='mb-3 w-full px-5'>
              <input type="password" value={userDetails.cPassword} onChange={(e)=>checkPassword(e.target.value)} placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' />
            </div>
         {!passwordMatch &&   < div className='mb-3 text-red-600 text-sm'>*Password and Confirm password must be same</div>}
            {/* Bio */}
            <div className='mb-3 w-full px-5 '>
              <input type="text" value={userDetails.bio}   onChange={e => setUserDetails({...userDetails, bio: e.target.value})}  placeholder='Bio' className='w-full border border-gray-300 rounded p-2 ' />
            </div>
            {/* Reset & Update Button */}
            <div className='flex justify-end w-full px-5 mt-5 gap-3'>
              <button className='bg-gray-600 text-white py-2 px-3 rounded'  onClick={handleResetForm}>RESET</button>
              <button className='bg-green-600 text-white py-2 px-3 rounded'  onClick={handleUpdateProfile}>UPDATE</button>
            </div>
          </div>
        </div>
      </div>}
      {/* toaster */}
      <ToastContainer position='top-right' autoClose={3000} theme='colored'/>
    </>
  )
}

export default Edit
