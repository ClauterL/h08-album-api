// H08T01 & H08T02 – Integraatiotestit albumeille
import mongoose from 'mongoose'
import request  from 'supertest'
import app      from '../app.js'
import Album    from '../models/Album.js'
import 'dotenv/config'

// Testitietokanta
const TEST_ALBUMS = [
  { artist: 'Toto',       title: 'Toto IV',      year: 1982, genre: 'Pop',  tracks: 10 },
  { artist: 'Steely Dan', title: 'Aja',           year: 1977, genre: 'Jazz', tracks: 7  },
  { artist: 'Miles Davis','title': 'Kind of Blue',year: 1959, genre: 'Jazz', tracks: 5  }
]

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI)
  // Alustetaan testitietokanta tunnetulla datajoukolla
  await Album.deleteMany({})
  await Album.insertMany(TEST_ALBUMS)
})

afterAll(async () => {
  await Album.deleteMany({})
  await mongoose.disconnect()
})

// H08T01 – GET /api/albums palauttaa oikean määrän albumeita
describe('GET /api/albums', () => {
  test('palauttaa kaikki albumit (3 kpl)', async () => {
    const res = await request(app).get('/api/albums')
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.length).toBe(TEST_ALBUMS.length)
  })
})

// H08T02 – POST /api/albums lisää albumin oikein
describe('POST /api/albums', () => {
  test('lisää uuden albumin ja albumien määrä kasvaa yhdellä', async () => {
    const newAlbum = { artist: 'Pink Floyd', title: 'The Wall', year: 1979, genre: 'Rock', tracks: 26 }
    const res = await request(app).post('/api/albums').send(newAlbum)

    expect(res.statusCode).toBe(201)
    expect(res.body.artist).toBe(newAlbum.artist)
    expect(res.body.title).toBe(newAlbum.title)

    // Varmistetaan että albumien määrä kasvoi
    const listRes = await request(app).get('/api/albums')
    expect(listRes.body.length).toBe(TEST_ALBUMS.length + 1)
  })
})
