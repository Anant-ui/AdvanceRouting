import React from 'react'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Product from './Pages/Product'
import Contact from './Pages/Contact'
import NotFound from './Pages/NotFound'
import Kids from './Pages/Kids'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Courses from './Pages/Courses'
import CoursesDetail from './Pages/CoursesDetail'
import NavBar2 from './Components/NavBar2'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <NavBar/>
      <NavBar2/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/courses' element={<Courses/>}/>
          <Route path='/courses/:courseId' element={<CoursesDetail/>}/>

          <Route path='/product' element={<Product/>}>
            <Route path='men' element={<Men/>}/>
            <Route path='women' element={<Women/>}/>
            <Route path='kids' element={<Kids/>}/>
          </Route>
          <Route path='/contact' element={<Contact/>}/>

          <Route path='*' element={<NotFound/>}/>
        </Routes>
      <Footer/>
    </div>
  )
}

export default App
