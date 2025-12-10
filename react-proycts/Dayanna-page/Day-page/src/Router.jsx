import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './views/About'
import Expirience from './views/Expirience'
import Contact from './views/Contact'

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route element={<Layout></Layout>}>
              <Route path='/' element={<About></About>}></Route>
              <Route path='/experiencia' element={<Expirience></Expirience>}></Route>
              <Route path='/contact' element={<Contact></Contact>}></Route>
          </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter