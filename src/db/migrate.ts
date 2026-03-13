import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'

import 'dotenv/config'

async function main() {
  const DATABASE_URL = process.env.DATABASE_URL
  if (!DATABASE_URL) {
    throw new Error('DATABASE_URL is not set')
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  const db = drizzle(pool)

  console.log('Running migrations')
  await migrate(db, { migrationsFolder: 'drizzle' })

  console.log('Migrated successfully')
  process.exit(0)
}

main().catch(e => {
  console.error('Migration failed')
  console.error('➜', e)
  process.exit(1)
})
