import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.JWT_SECRET
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

export function signToken(payload) {
  if (!JWT_SECRET) throw new Error('JWT_SECRET not defined')
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

export function verifyToken(token) {
  if (!JWT_SECRET) throw new Error('JWT_SECRET not defined')
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch {
    return null
  }
}

export async function hashPassword(plain) {
  return bcrypt.hash(plain, 12)
}

export async function comparePassword(plain, hash) {
  return bcrypt.compare(plain, hash)
}
