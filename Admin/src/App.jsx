import React from 'react'
import { Route, Routes } from "react-router-dom";
import Home from './pages/Home';
import Login from './components/Login'
import List from './components/List'
import AgentCreation from './components/AgentCreation'
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div className=''>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list" element={<List />} />
        <Route path="/agent" element={<AgentCreation />} />
      </Routes>
    </div>
  )
}

export default App