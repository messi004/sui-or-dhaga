import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_yUTCK59AGQJg@ep-proud-darkness-a1criwut-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

let pool;

if (!global._pgPool) {
    global._pgPool = new Pool({
        connectionString,
        ssl: { rejectUnauthorized: false },
        max: 10,
    });
}

pool = global._pgPool;

export default pool;

export async function query(text, params) {
    const client = await pool.connect();
    try {
        const result = await client.query(text, params);
        return result;
    } finally {
        client.release();
    }
}
