
import 'bootstrap/dist/css/bootstrap.min.css';import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar/Navbar'
import Intro from './Intro/Intro';
import Service from './Servicess/Servicess';
import Experience from './Experience/Experience';
import Works from './Works/Works';
import Portfolio from './Portfolio/Portfolio';
import Testimonial from './Testimonials/Testimonials';
import Contact from './Intro/Contact/Contact';
import Footer from './Footer/Footer';


function App() {
  

  return (
    <>

 <Navbar/>
 <Intro/>
 <Service/>
 <Experience/>
 <Works/>
 <Portfolio/>
 <Testimonial/>
 <Contact/>
 <br></br>
 <Footer/>


 

 

 
    
    </>
  )
}

export default App
