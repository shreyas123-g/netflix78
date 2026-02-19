import axios from 'axios'

const client = axios.create({
  baseURL: '/api',
})

export async function apiSignup(payload) {
  const { data } = await client.post('/signup', payload)
  return data
}

export async function apiLogin(payload) {
  const { data } = await client.post('/login', payload)
  return data
}

