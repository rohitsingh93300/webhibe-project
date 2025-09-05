import React from 'react'
import Navbar from './components/Navbar'
import DayOfTheDeal from './components/DayOfTheDeal'
import Banners from './components/Banners'
import Navbar2 from './components/Navbar2'
import MobileNav from './components/MobileNav'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Navbar2/>
      <MobileNav/>
      <DayOfTheDeal/>
      <Banners/>
    </div>
  )
}

export default App
