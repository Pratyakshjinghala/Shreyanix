import { useState } from 'react'
import AdminApp from "./admin/AdminApp";
import './App.css'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Projects from './pages/Projects'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'
import BlogDetail from './pages/BlogDetail';

import CareerHome from './pages/CareerHome';
import AllJobs from './pages/AllJobs';
import JobDetail from './pages/JobDetail';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';

function App() {
 const location = useLocation();

  // 🔐 Admin route check
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
    <ScrollManager/>
     {/* 🌐 Public Navbar */}
      {!isAdminRoute && <Navbar />}
   <Routes>
   <Route path="/admin/*" element={<AdminApp />} />

    <Route path='/' element={<Home/>} />
    <Route path='/services' element={<Services/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/projects' element={<Projects/>} />
    <Route path='/blogs' element={<Blogs/>} />
    <Route path="/blogs/:slug" element={<BlogDetail />} />
    <Route path='/contact' element={<Contact/>} />
    <Route path="/career" element={<CareerHome />} />
<Route path="/career/jobs" element={<AllJobs />} />
<Route path="/career/:slug" element={<JobDetail />} />
   </Routes>



   {!isAdminRoute && <Footer/>}
    </>
  )
}

export default App
