// Vercel serverless function — proxies Travelpayouts API to avoid CORS
// File: api/prices.js

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const { origin = 'SIN', destination, depart_date, currency = 'sgd' } = req.query;
  const TOKEN = process.env.TP_TOKEN || 'da3d438c38b23cf5d05db0175e0adceb';

  if (!destination) {
    return res.status(400).json({ error: 'destination required' });
  }

  try {
    const params = new URLSearchParams({ origin, destination, currency, token: TOKEN });
    if (depart_date) params.set('depart_date', depart_date);

    const url = `https://api.travelpayouts.com/v1/prices/cheap?${params}`;
    const response = await fetch(url);
    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
