import { useEffect, useState } from 'react';
import { adminUpdateAPI } from '../../services/allApi';
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'
import { FaPen } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';


function AdminSettings() {
  const [adminDetails, setadminDetails] = useState({ username: "", password: "", cPassword: "",id: ""})
  const [existinPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [imgType, setImgType] = useState(false)
  const [passwordMatch, setpasswordMatch] = useState(true)
  const navigate=useNavigate()


    useEffect(() => {
      if (sessionStorage.getItem("user")) {
        const user = JSON.parse(sessionStorage.getItem("user"))
        setadminDetails({ ...adminDetails, username: user.username, bio: user.bio, role: user.role, id: user._id })
        setExistingPicture(user.profilePic)
      }
    }, [])  


//image upload file
  const handleFileUpload = (e) => {
    console.log(e.target.files[0]);
    const imgFile = e.target.files[0]
    if (imgFile.type.startsWith('image/')) {
      setadminDetails({ ...adminDetails, profilePic: e.target.files[0] })
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImgType(true)
    } else {
      setImgType(false)
    }

  }

//password match
  const checkPassword = (data) => {
    setadminDetails({ ...adminDetails, cPassword: data })
    adminDetails.password == data ? setpasswordMatch(true) : setpasswordMatch(false)
  }

  //resetform
  const handleResetForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setadminDetails({ ...adminDetails, username: user.username, bio: user.bio, role: user.role, id: user._id, password: "", cPassword: "", profilePic: "" })
    setExistingPicture(user.profilePic)
    setPreview("")
    setImgType(false)
    setpasswordMatch(true)

  }

  //updateProfile
  const handleUpdateProfile = async () => {
    const { username, password, cPassword, profilePic, bio, role, id } = adminDetails
    if (!username || !password || !cPassword || !bio) {
      toast.info("please fill missing fields")
    } else if (passwordMatch) {
      const reqBody = new FormData() 
      for (let key in adminDetails) { 
        if (key != "profilePic") { 
          reqBody.append(key, adminDetails[key]) 
        } else {
          preview ? reqBody.append("profilePic", profilePic) : reqBody.append("profilePic", existinPicture) 
        }
      }

      // api call
      const result = await adminUpdateAPI(id, reqBody)
      console.log(result);
      if (result.status == 200) {
        toast.success("admin profile updated")
        setTimeout(() => {
          sessionStorage.clear()
          navigate('/login')
        }, 2500)
      }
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
          <h1 className='text-3xl font-bold  text-center mb-10'>Settings</h1>
          <div className='md:grid grid-cols-2 items-center'>
            {/* text-part */}
            <div>
              <h2 className='text-xl mb-5 font-bold'>Welcome, Admin 👋</h2>
              <p className='text-justify '>This is your personal administration space where you can manage your account details, system preferences, and platform roles with ease. From here, you can update essential information such as your username, password, contact details, and notification preferences — ensuring your access remains secure and personalized.
              </p>
              <h4 className='text-lg my-5 font-bold'>🔧 What You Can Manage in This Section:</h4>
              <ul>
                <li >✏️ Update personal details (name, email, role, profile picture)</li>
                <li>🔐 Change or reset your password</li>
                <li>📢 Configure notification and alert preferences</li>
                <li>👥 Manage permissions based on assigned access level</li>
                <li>🧩 Customize dashboard visibility and layout</li>
              </ul>
              <p className='my-5 text-justify'>Your profile settings help ensure your administrative tools work the way you need them to — securely, efficiently, and with complete control. Thank you for keeping the platform organized and running smoothly. Continue managing, updating, and improving the system — one step at a time. 🚀📚</p>
            </div>
            {/* edit  form*/}
            <div className='flex justify-center items-center flex-col m-10 bg-blue-100 h-140 rounded'>
              {/* Edit picture */}
              <label htmlFor="userProfile">
                <input type='file' id='userProfile' hidden onChange={e => handleFileUpload(e)} />
                {
                  existinPicture == "" ?
                    <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52 ' src={preview ? preview : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2XHmxROgOWcYHKaEW2-hBs09sUbpH-9kZarUft67BeA&s=10"} alt="admin" />
                    :
                    existinPicture.startsWith("https://lh3.googleusercontent.com/") ?
                      <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52 ' src={preview ? preview : existinPicture} alt="admin" />
                      :
                      <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52 ' src={preview ? preview : `${axiosInstance.defaults.baseURL}/uploads/${existinPicture}`} alt="admin" />
                }

                <button className='bg-black text-white px-3 py-2 rounded z-53' style={{ marginLeft: '70px', marginTop: '-15px' }} ><FaPen /></button>
              </label>
              {!imgType && <div className='mt-3 text-yellow-600 text-sm'>*Only accept image file</div>}
              {/* username */}
              <div className='mt-10 mb-3 w-full px-5'>
                <input type="text" value={adminDetails.username} onChange={e => setadminDetails({ ...adminDetails, username: e.target.value })} placeholder='username' className='w-full border border-gray-300 p-2' />
              </div>
              {/* New Password */}
              <div className='mb-3 w-full px-5'>
                <input type="password" value={adminDetails.password} onChange={e => setadminDetails({ ...adminDetails, password: e.target.value })} placeholder='New Password' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* Confirm Password */}
              <div className='mb-3 w-full px-5'>
                <input type="password" value={adminDetails.cPassword} onChange={(e) => checkPassword(e.target.value)} placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {!passwordMatch && < div className='mb-3 text-red-600 text-sm'> *Password and Confirm password must be same</div>}
              {/* Bio */}
              <div className='mb-3 w-full px-5 '>
                <input type="text" value={adminDetails.bio} onChange={e => setadminDetails({ ...adminDetails, bio: e.target.value })} placeholder='Bio' className='w-full border border-gray-300 rounded p-2 ' />
              </div>
              {/* Reset & Update Button */}
              <div className='flex justify-end w-full px-5 mt-5 gap-3'>
                <button className='bg-gray-600 text-white py-2 px-3 rounded' onClick={handleResetForm} >RESET</button>
                <button className='bg-green-600 text-white py-2 px-3 rounded' onClick={handleUpdateProfile}  >UPDATE</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* toaster */}
      <ToastContainer position='top-right' autoClose={3000} theme='colored' />
    </>
  )
}

export default AdminSettings
