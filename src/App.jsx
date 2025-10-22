import { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Contact from './pages/Contact'
import Result from './pages/Result'
import Quiz from './pages/Quiz'
import Notfound from './pages/Notfound'



function App() {


  return (

    <>

    <BrowserRouter>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>}/>
      <Route path='/quiz' element={<Quiz/>}/>
      <Route path='result' element={<Result/>}/>
      <Route path='*' element={<Notfound/>}/>
    </Routes>
    
    </BrowserRouter>

    
    
    </>
    
  )
}

export default App
