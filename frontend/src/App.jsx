import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Ads from './pages/Ads.jsx'
import Products from './pages/Products.jsx'
import Settings from './pages/Settings.jsx'
import { api } from './api/index.js'

export default function App() {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const tg = window.Telegram?.WebApp
    tg?.expand?.()
    const initData = tg?.initData
    const initDataUnsafe = tg?.initDataUnsafe
    if (initData) {
      api.loginWithTelegram(initData).then((res) => {
        if (res?.ok) {
          setUser(res.user || initDataUnsafe?.user || null)
          setToken(res.token)
          navigate('/')
        } else {
          alert('Авторизация не прошла')
        }
      }).catch(() => alert('Сервер недоступен'))
    } else {
      // Для локальной разработки вне Telegram
      setUser({ first_name: 'Dev', username: 'local' })
    }
  }, [])

  return (
    <div>
      <nav className="nav">
        <Link to="/">Дашборд</Link>
        <Link to="/ads">Реклама</Link>
        <Link to="/products">Товары</Link>
        <Link to="/settings">Настройки</Link>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/ads" element={<Ads />} />
          <Route path="/products" element={<Products />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  )
}
