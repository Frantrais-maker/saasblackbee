import React, { useEffect, useState } from 'react'
import { api } from '../api/index.js'

export default function Ads() {
  const [list, setList] = useState([])

  useEffect(() => {
    api.getMockAds().then(r => setList(r.campaigns || []))
  }, [])

  return (
    <div>
      <h1>Реклама</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Кампания</th><th>Платформа</th><th>Ставка</th><th>Статус</th><th></th>
          </tr>
        </thead>
        <tbody>
          {list.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.platform}</td>
              <td>{c.bid}</td>
              <td>{c.status}</td>
              <td><button>Изменить</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
