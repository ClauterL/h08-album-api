// H08 – server.js (pilvipalveluun julkaisua varten)
import 'dotenv/config'
import mongoose from 'mongoose'
import app from './app.js'

const PORT = process.env.PORT || 3000

console.log('Yhdistetään MongoDB Atlasiin...')
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log(`Server at http://localhost:${PORT}`))
  })
  .catch(err => { console.error('MongoDB virhe:', err.message); process.exit(1) })
