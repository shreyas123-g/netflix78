import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 4000

const DATA_DIR = path.join(__dirname, 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, '[]', 'utf8')
}

function readUsers() {
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8')
}

app.use(
  cors({
    origin: ['http://localhost:5173'],
    credentials: false,
  })
)
app.use(express.json())

app.post('/api/signup', (req, res, next) => {
  try {
    const { name, email, password } = req.body || {}

    const normalizedEmail = (email ?? '').trim().toLowerCase()
    const normalizedName = (name ?? '').trim()
    const pw = password ?? ''

    if (!normalizedEmail || !normalizedName || !pw) {
      return res.status(400).json({ message: 'Name, email and password are required.' })
    }

    const users = readUsers()
    const exists = users.some((u) => u.email === normalizedEmail)
    if (exists) {
      return res.status(409).json({ message: 'An account with that email already exists.' })
    }

    const newUser = { id: Date.now().toString(), name: normalizedName, email: normalizedEmail, password: pw }
    users.push(newUser)
    writeUsers(users)

    return res.status(201).json({ user: { id: newUser.id, name: newUser.name, email: newUser.email } })
  } catch (err) {
    next(err)
  }
})

app.post('/api/login', (req, res, next) => {
  try {
    const { email, password } = req.body || {}
    const normalizedEmail = (email ?? '').trim().toLowerCase()
    const pw = password ?? ''

    if (!normalizedEmail || !pw) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const users = readUsers()
    const match = users.find((u) => u.email === normalizedEmail && u.password === pw)

    if (!match) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    return res.json({ user: { id: match.id, name: match.name, email: match.email } })
  } catch (err) {
    next(err)
  }
})

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Centralized error handler so the client gets a clean JSON 500 instead of crashing
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error('Auth API error:', err)
  res.status(500).json({ message: 'Internal server error. Please try again.' })
})

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Auth API listening on http://localhost:${PORT}`)
})

