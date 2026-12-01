import React, { useContext, useState } from 'react'
import { FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import {  toast } from 'react-toastify';
import { FaEyeSlash } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { googleLoginApI, loginAPI, registerAPI } from '../services/allApi'
import { routeGuardContext } from '../ContextAPI/RouteGuard'


function Auth({ insideRegister }) {
  const navigate = useNavigate()
  const [togglePassword, setTogglePassword] = useState(false)
  const {role,setRole,authorisedUser,setAuthorisedUser} = useContext(routeGuardContext)

  const formik = useFormik({
    initialValues: {
      username: "demo",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, "Must be atleast 3 characters").required("username is required"),
      email: Yup.string().email("Invalid email ").required("email  required"),
      password: Yup.string().required("Invalid password")
    }),

    onSubmit: (values, { resetForm }) => {
      console.log(values)
      if (insideRegister) {
        console.log("register api");
        handleRegister(values)
      } else {
        console.log("login api");
        handleLogin(values)
      }
      resetForm()
    }
  })

const handleRegister = async (userdata) => {
    const result = await registerAPI(userdata)
    console.log(result);
    if (result.status == 200) {
      toast.success("registered successfully !!!")
      navigate('/login')
    } else {
      toast.error(result.response)
    }
  }

const handleLogin = async (userData) => {
  const result = await loginAPI(userData)

  if (result.status == 200) {
    toast.success("Login Successful")

    sessionStorage.setItem("token", result.data.token)
    sessionStorage.setItem("user", JSON.stringify(result.data.user))
    setAuthorisedUser(true)
    if (result.data.user.role == "admin") {
      navigate('/admin/dashboard')
      setRole("admin")
    } else {
      navigate('/')
      setRole("user")
    }
  } else {
    toast.error(result.response)
  }
}



  const handleGoogleLogin = async (credentialResponse) => {
    console.log('inside google login')
    console.log(credentialResponse)
    const { email, name, picture } = jwtDecode(credentialResponse.credential)
    console.log(email, name, picture);
    // api call
    const result = await googleLoginApI({ email, username: name, password: "googlePassword", picture })
    console.log(result);
    if (result.status == 200) {
      toast.success("login Successful")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user",JSON.stringify( result.data.user))
      if(result.data.user.role =="admin"){
        navigate('/admin/dashboard')
      }else{
        navigate('/')
      }

    }

  }

  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center bg-[url(/books.jpeg)] bg-cover bg-center   text-white'>
        <div className="p-10">
          <h1 className="text-center font-bold text-3xl text-black">BOOK STORE</h1>
          <div style={{ width: '400px' }} className='bg-black text-white p-5 flex justify-center items-center flex-col rounded-3xl my-5'>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%' }} className="border mb-5 flex justify-center items-center">
              <FaUser className='text-3xl' />
            </div>
            <h1 className="text-2xl"> {insideRegister ? 'Register' : 'Login'}</h1>
            <form className="my-5 w-full" onSubmit={formik.handleSubmit}>
              {/*username*/}
              {insideRegister && <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mt-5 mb-3 text-black' type="text" placeholder='username' />
                <div className="mb-3 text-xs text-yellow-400">{formik.errors.username}</div>
              </>}

              {/*email*/}
              <input name='email' value={formik.values.email} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mt-5 mb-3 text-black' type="text" placeholder='email' />
              <div className="mb-3 text-xs text-yellow-400">{formik.errors.email}</div>

              {/*password */}
              <div className='flex items-center'>
                <input name='password' value={formik.values.password} onChange={formik.handleChange} className='bg-white p-2 w-full rounded mt-5 mb-3 text-black' type={togglePassword ? "text" : "password"} placeholder='password' />
                {togglePassword ?
                  <FaEyeSlash onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '10px', marginLeft: '-30px' }} /> :

                  <FaEye onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '10px', marginLeft: '-30px' }} />
                }
              </div>
              <div className="mb-3 text-xs text-yellow-400">{formik.errors.password}</div>

              {/*forgot password */}
              <div className="flex justify-between mb-5">
                <p className="text-xs text-orange-300">*Never share your password with others. </p>
                {!insideRegister && <button className="text-xs underline text-blue-600">Forgot Password</button>}
              </div>

              {/*login/register btn */}
              <div className="text-center">
                {insideRegister ?
                  <button type='submit' className="bg-green-700 p-2 w-full rounded">Register</button>
                  :
                  <button type='submit' className="bg-green-700 p-2 w-full rounded">Login</button>}
              </div>
              {/*google authentication */}
              {!insideRegister && <div className="my-5 text-center">
                <p>--------------------------or-------------------------</p>
                <div className="mt-2 flex justify-center items-center w-full">
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      handleGoogleLogin(credentialResponse);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
              </div>}

              {/*new / already exist user */}
              <div className="my-5 text-center">

                {insideRegister ? <p className='text-blue-500'>Existing user? <Link to={'/login'} className='
                    underline ms-5'>Login</Link></p>
                  :
                  <p className='text-blue-500'>New User? <Link to={'/register'} className='underline m-5'>Register</Link></p>}
              </div>
            </form>
          </div>
        </div>
      </div>
      
    </>
  )
}

export default Auth