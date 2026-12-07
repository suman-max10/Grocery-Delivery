// import React from 'react'
import {Toaster} from "react-hot-toast"
import { Routes } from "react-router-dom"

const App = () => {
  return (
    <> 
    <Toaster position="top-right" toastOptions={{duration: 3000,style:{ 
      background :'#1B3022', color:'#fff', borderRadius:"12px", fontSize:"14px" }}}/>

      <Routes>
        
      </Routes>
    
    </>
  )
}

export default App