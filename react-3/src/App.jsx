  import React, { useRef } from 'react'
 import { Route, Routes } from 'react-router-dom'
 import Home from './pages/Home.jsx'
import Agence from './pages/Agence.jsx'
import Project from './pages/Project.jsx'
import Navbar from './components/Navigation/Navbar.jsx'
import FullScreenNav from './components/Navigation/FullScreenNav.jsx'
  




 
 const App = () => {

   return (
      <div className='text-white'>
        <Navbar />
        <FullScreenNav /> 
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Agence' element={<Agence />} />
          <Route path='/project' element={<Project />} />
        </Routes>
      </div>
   )
 }
 
 export default App
 