import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Banner from './components/Banner/Banner.jsx'
import Bannerlingo from './components/Bannerlingo/Bannerlingo.jsx'
import Article from './components/Article/Article.jsx'
import Skincare from './components/Skincare/Skincare.jsx'
import Marquee from './components/Marquee/Marquee.jsx'
function App() {

  return (
    <>
      <Navbar />
      {/* <Banner /> */}
      <Marquee/>
      <Skincare/>
       <Marquee/>
      <Article/>
      <Bannerlingo />
      <Footer/>
    </>
  )
}

export default App;
