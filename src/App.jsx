import React,{useState} from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero'
import Trustedby from './components/trustedby'
import Services from './components/Services'
import Ourwork from './components/Ourwork'
import Teams from './components/Teams'
import Contactus from './components/Contactus'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'

const App = () =>{
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')
  return (
    <div className='dark:bg-black relative'>
      <Toaster/>
      <Navbar theme={theme} setTheme={setTheme}/>
      <Hero/>
      <Trustedby/>
      <Services/>
      <Ourwork/>
      <Teams/>
      <Contactus/>
      <Footer theme={theme}/>
    </div>
  )
}

export default App