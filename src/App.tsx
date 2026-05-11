import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ConfigProvider } from 'tdesign-react'
import Layout from './components/Layout'
import Home from './pages/Home'
import BookDetail from './pages/BookDetail.tsx'
import Login from './pages/Login.tsx'
import Register from './pages/Register.tsx'
import Cart from './pages/Cart.tsx'
import Profile from './pages/Profile.tsx'
import 'tdesign-react/esm/style/index.js'

function App() {
  return (
    <ConfigProvider globalConfig={{}}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book/:id" element={<BookDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Layout>
      </Router>
    </ConfigProvider>
  )
}

export default App