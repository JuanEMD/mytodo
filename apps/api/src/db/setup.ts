import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { pool } from './pool.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function setupDatabase(): Promise<void> {
  const schemaPath = join(__dirname, 'schema.sql');
  const sql = readFileSync(schemaPath, 'utf-8');

  console.log('🔧 Setting up database schema...');

  try {
    await pool.query(sql);
    console.log('✅ Database schema created successfully.');
  } catch (error) {
    console.error('❌ Failed to set up database:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

setupDatabase();
