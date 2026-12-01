import './App.css'


// Admin
import AdminDashboard from './Admin/Pages/AdminDashboard'
import AdminResource from './Admin/Pages/AdminResource'
import AdminSettings from './Admin/Pages/AdminSettings'


//User
import Contact from './User/Contact'
import Books from './User/Pages/Books'
import Home from './User/Pages/Home'
import Profile from './User/Pages/Profile'
import View from './User/Pages/View'
import PaymentSuccess from './User/Pages/PaymentSuccess'
import PaymentFailed from './User/Pages/PaymentFailed'

// Guest Users
import Auth from './Pages/Auth'
import Pnf from './Pages/Pnf'
import Preloader from './Components/Preloader'
import { useContext, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { routeGuardContext } from './ContextAPI/RouteGuard'


function App() {

  const [isLoading, SetisLoading] = useState(true)
  const{role}=useContext(routeGuardContext)

  setTimeout(() => {
    SetisLoading(false)
  }, 5000)

  return (
    <>
      <Routes>
        <Route path='/' element={isLoading ? <Preloader /> : <Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/books' element={<Books />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister />} />

       {
       role =="user" && 
         <>
        <Route path='/profile/:id' element={<Profile />} />
        <Route path='/books/:id' element={<View />} />
        <Route path='/payment-success' element={<PaymentSuccess />} />
        <Route path='/payment-failed' element={<PaymentFailed />} />
        </>
        }
     {
        role == "admin"  &&
      <>
        <Route path='/admin/dashboard' element={isLoading ? <Preloader /> : <AdminDashboard />} />
        <Route path='/admin/resources' element={<AdminResource />} />
        <Route path='/admin/settings' element={<AdminSettings />} />
      </>
     }
      </Routes>
       <ToastContainer position="top-right"  autoClose={3000} theme="colored"/>

    </>
  )
}

export default App
