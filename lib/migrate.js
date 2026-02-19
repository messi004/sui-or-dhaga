// Script to run DB migration
import { query } from './db.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function migrate() {
    try {
        console.log('Running database migration...');
        const sql = readFileSync(join(__dirname, 'schema.sql'), 'utf8');

        // Split by semicolons and run each statement
        const statements = sql.split(';').filter(s => s.trim().length > 0);

        for (const statement of statements) {
            if (statement.trim()) {
                await query(statement);
            }
        }

        // Create admin user with proper bcrypt hash
        const hash = await bcrypt.hash('suiordhaga123', 10);
        await query(
            `INSERT INTO admin_users (username, password_hash) VALUES ($1, $2) 
       ON CONFLICT (username) DO UPDATE SET password_hash = $2`,
            ['admin', hash]
        );

        console.log('Migration completed successfully!');
        console.log('Admin credentials: admin / suiordhaga123');
        process.exit(0);
    } catch (err) {
        console.error('Migration failed:', err);
        process.exit(1);
    }
}

migrate();
