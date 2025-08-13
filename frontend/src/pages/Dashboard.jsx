import React from 'react'

export default function Dashboard({ user }) {
  return (
    <div>
      <h1>Дашборд</h1>
      <p>Добро пожаловать{user ? `, ${user.first_name}` : ''}!</p>
      <div className="cards">
        <div className="card"><div className="label">Выручка сегодня</div><div className="value">₽ 45 320</div></div>
        <div className="card"><div className="label">Заказы</div><div className="value">128</div></div>
        <div className="card"><div className="label">ROI рекламы</div><div className="value">212%</div></div>
      </div>
    </div>
  )
}
