// import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Detail from './components/Details/Detail'
import News from './components/News/News'
import Podcast from './components/Podcast/Podcast'
import Pan from './components/Pan/Pan'
import Fan from './components/PanVideo/Fan'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Detail/>
      <News/>
      <Podcast/>
      <Pan/>
      <Fan/>
      <Footer/>
      </>
  )
}

export default App