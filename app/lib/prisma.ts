// Cliente de Prisma para Next.js
// Este archivo asegura que solo haya una instancia del cliente en desarrollo

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// aca creo el cliente de Prisma
// en produccion siempre crea una nueva instancia
// en desarrollo reutiliza la instancia existente para evitar el error de demasiadas conexiones
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: ['error', 'warn'],
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
