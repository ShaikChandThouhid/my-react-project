import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Banner from './components/Banner/Banner.jsx'
function App() {

  return (
    <>
      <Navbar />
      <Banner />
      <Footer/>
    </>
  )
}

export default App;
