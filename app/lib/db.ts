// Cliente de PostgreSQL directo usando pg
import dns from 'node:dns'
import { Pool, type PoolConfig } from 'pg'

const globalForPool = globalThis as unknown as {
  pool: Pool | undefined
}

// Crear el pool de conexiones
// En desarrollo reutiliza la instancia existente para evitar demasiadas conexiones
const poolConfig: PoolConfig = {
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
}

const needsSsl =
  Boolean(process.env.DATABASE_URL?.includes('supabase.co')) ||
  process.env.DATABASE_URI_SSL === 'true'

dns.setDefaultResultOrder?.('ipv4first')

if (needsSsl) {
  poolConfig.ssl = { rejectUnauthorized: false }
  poolConfig.idleTimeoutMillis = 60000
}

export const pool = globalForPool.pool ?? new Pool(poolConfig)

if (process.env.NODE_ENV !== 'production') globalForPool.pool = pool

// Helper para ejecutar queries
export async function query(text: string, params?: any[]) {
  const start = Date.now()
  const res = await pool.query(text, params)
  const duration = Date.now() - start
  console.log('Executed query', { text, duration, rows: res.rowCount })
  return res
}
