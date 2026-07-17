import React, { use, useState } from 'react'
import {Routes, Route} from 'react-router-dom'
import HeroSection from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Navbar from './components/Navbar'

const App = () => {

  const [user, setUser] = useState(null)
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<HeroSection/>}/>
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/skills' element={<Skills/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}

export default App
