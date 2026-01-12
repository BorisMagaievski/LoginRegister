import React from 'react'
import { Routes, Route } from 'react-router'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" index element={<Login/>} />
      <Route path="/Login" index element={<Login/>} />  
      <Route path="/register" index element={<Register/>} />
    </Routes>      

  )
}

