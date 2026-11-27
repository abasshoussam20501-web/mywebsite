import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Header from './head.jsx'

import User from './user.jsx'
function App() {
  const [ Val , setVal]= useState(1);
  
  return (
    <div>
    <Header/>
      <h1>Mon premier projet</h1>
      <p>Bienvenue DWM S4</p>
      <p> la valeur :{Val}</p> 
     
      <button onClick={()=>setVal(Val+1)}>+1 ajouter</button>



      <button onClick={()=>setVal(Val*1)}>*2</button>
      <User nom="ahmed" age="28"/>
      <User nom="ahlem" age="35"/>
      <User nom="salim" age="22"/>

     <p className="clp">Hello World</p>
     
     <p style={{color:"red",fontSize:"25px", fontWeight:"bold"}}>INSFP</p>
    </div>
  )
}

export default App






