import express from 'express'

const app = express()

const PORT = 3000

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'Mini-WMS API is running',
  })
})

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`)
})