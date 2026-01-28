import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link } from 'react-router-dom'
function App() {
  

  return (
    <>
    <div>

    <h2>OUI</h2>
    <Link to='/article'>Consulter les articles</Link> <br />
 <Link to='/about'>A propos</Link>
    
    </div>
    </>
  )
}

export default App
