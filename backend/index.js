import express from 'express';
import dotenv from 'dotenv';
import crypto from 'crypto';
import path from 'path';
import cors from 'cors';
import fs from 'fs';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 8080;
const BOT_TOKEN = process.env.BOT_TOKEN;
const PUBLIC_URL = process.env.PUBLIC_URL || 'https://example.com';

function validateTelegramInitData(rawInitData, botToken) {
  // Per Telegram docs:
  // 1) secret_key = SHA256(bot_token)
  // 2) data_check_string = sort params from initData (except 'hash'), join with \n
  // 3) check_hash = HMAC_SHA256(data_check_string, secret_key)
  // 4) compare hex(check_hash) === hash
  // rawInitData may look like: 'query_id=...&user=...&auth_date=...&hash=...'
  try {
    const params = new URLSearchParams(rawInitData);
    const hash = params.get('hash');
    params.delete('hash');
    const data = [];
    for (const [k, v] of params.entries()) {
      data.push(`${k}=${v}`);
    }
    data.sort();
    const dataCheckString = data.join('\n');

    const secretKey = crypto.createHash('sha256').update(botToken).digest();
    const hmac = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

    return crypto.timingSafeEqual(Buffer.from(hmac, 'hex'), Buffer.from(hash, 'hex'));
  } catch (e) {
    console.error('validateTelegramInitData error:', e);
    return false;
  }
}

// ---- API ----

// Health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Auth via Telegram initData
app.post('/api/auth/telegram', (req, res) => {
  const { initData } = req.body || {};
  if (!initData || !BOT_TOKEN) {
    return res.status(400).json({ ok: false, error: 'Missing initData or BOT_TOKEN' });
  }
  const valid = validateTelegramInitData(initData, BOT_TOKEN);
  if (!valid) {
    return res.status(401).json({ ok: false, error: 'Invalid initData' });
  }

  // Parse user info from initData
  const params = new URLSearchParams(initData);
  const userJson = params.get('user');
  let user = null;
  try { user = JSON.parse(userJson); } catch {}

  // Here you would create/find user in DB. For MVP we just return a fake token.
  const token = crypto.randomBytes(16).toString('hex');
  res.json({ ok: true, token, user });
});

// Mock products
app.get('/api/products/mock', (req, res) => {
  res.json({
    ok: true,
    items: [
      { id: 'WB-101', title: 'Рюкзак городской', price: 2990, stock: 42, platform: 'WB' },
      { id: 'OZ-202', title: 'Наушники беспроводные', price: 4990, stock: 13, platform: 'Ozon' },
      { id: 'YM-303', title: 'Термокружка 500мл', price: 1290, stock: 88, platform: 'Я.Маркет' },
    ]
  });
});

// Mock ads
app.get('/api/ads/mock', (req, res) => {
  res.json({
    ok: true,
    campaigns: [
      { id: 'WB-C1', name: 'Брендовый трафик', platform: 'WB', bid: 7.5, status: 'ON' },
      { id: 'OZ-C2', name: 'Категория Аксессуары', platform: 'Ozon', bid: 12.0, status: 'OFF' },
      { id: 'YM-C3', name: 'Термокружки', platform: 'Я.Маркет', bid: 9.0, status: 'ON' },
    ]
  });
});

// Save marketplace API keys (MVP: in-memory)
let KEYS = {};
app.post('/api/settings/keys', (req, res) => {
  const { wbKey, ozonClientId, ozonApiKey, ymToken } = req.body || {};
  KEYS = { wbKey, ozonClientId, ozonApiKey, ymToken };
  res.json({ ok: true });
});

// ---- Static frontend (dist) ----
const __dirname2 = process.cwd();
const distPath = path.join(__dirname2, 'frontend', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  if (!BOT_TOKEN) console.warn('WARNING: BOT_TOKEN is not set');
});
