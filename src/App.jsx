import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Users from './components/Users'
import Header from './components/Header'
import AddUserForm from './components/AddUserForm'

const App = () => {
  return (
    <>
    <Header/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/Users' element={<Users/>}/>
    <Route path='/addNewUser' element={<AddUserForm/>}/>
    </Routes>
    </>
  )
}

export default App
