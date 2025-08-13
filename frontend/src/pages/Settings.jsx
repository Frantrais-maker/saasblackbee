import React, { useState } from 'react'
import { api } from '../api/index.js'

export default function Settings() {
  const [form, setForm] = useState({
    wbKey: '',
    ozonClientId: '',
    ozonApiKey: '',
    ymToken: ''
  })

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSave = async () => {
    const res = await api.saveKeys(form)
    if (res.ok) alert('Сохранено')
  }

  return (
    <div>
      <h1>Настройки</h1>
      <div className="form">
        <label>WB API Key <input name="wbKey" value={form.wbKey} onChange={onChange} /></label>
        <label>Ozon Client ID <input name="ozonClientId" value={form.ozonClientId} onChange={onChange} /></label>
        <label>Ozon API Key <input name="ozonApiKey" value={form.ozonApiKey} onChange={onChange} /></label>
        <label>Я.Маркет OAuth <input name="ymToken" value={form.ymToken} onChange={onChange} /></label>
        <button onClick={onSave}>Сохранить</button>
      </div>
    </div>
  )
}
