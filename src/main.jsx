import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import App from './App.jsx'
import Landing from './Landing.jsx'
import "./index.css"



createRoot(document.getElementById('root')).render(
<BrowserRouter>
<Routes>
  <Route path='/' element={<App/>}></Route>
  <Route path='/landing' element={<Landing/>}></Route>
</Routes>
</BrowserRouter>
)
