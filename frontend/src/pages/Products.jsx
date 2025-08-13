import React, { useEffect, useState } from 'react'
import { api } from '../api/index.js'

export default function Products() {
  const [items, setItems] = useState([])

  useEffect(() => {
    api.getMockProducts().then(r => setItems(r.items || []))
  }, [])

  return (
    <div>
      <h1>Товары</h1>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th><th>Название</th><th>Цена</th><th>Остаток</th><th>Платформа</th>
          </tr>
        </thead>
        <tbody>
          {items.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>{p.price}</td>
              <td>{p.stock}</td>
              <td>{p.platform}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
