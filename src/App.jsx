import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from './components/Hero'
import Herotab from './components/Herotab'

function App() {
 

  return (
    <>
      
      <div className="hidden lg:inline-block w-full h-screen">
        <Hero />
      </div>
      <div className="hidden md:inline-block w-full h-screen">
        <Herotab />
      </div>
      <div className="hidden sm:inline-block md:hidden w-full h-screen">
        <Herotab />
      </div>
    </>
  )
}

export default App
