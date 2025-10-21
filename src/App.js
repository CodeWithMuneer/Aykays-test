import React from 'react'
import './App.css';
import Header from './Header';
import HeroSection from './HeroSection';
import Blog from './Blog';
import Hero from './Hero';
import HeroSection2 from './HeroSection2';
import HeroSection3 from './HeroSection3';
import Footer from './Footer';

const App = () => {
  return (
    <>
     <Header/>
     <HeroSection/>
     <Blog/>
     <Hero/> 
     <HeroSection2/>
     <HeroSection3/>
     <Footer/>
    </>
  )
}

export default App;
