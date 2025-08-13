export const api = {
  async loginWithTelegram(initData) {
    const res = await fetch('/api/auth/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initData })
    })
    return res.json()
  },
  async getMockProducts() {
    const res = await fetch('/api/products/mock')
    return res.json()
  },
  async getMockAds() {
    const res = await fetch('/api/ads/mock')
    return res.json()
  },
  async saveKeys(data) {
    const res = await fetch('/api/settings/keys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return res.json()
  }
}
