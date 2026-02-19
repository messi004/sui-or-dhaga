const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_yUTCK59AGQJg@ep-proud-darkness-a1criwut-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
});

async function cleanup() {
    try {
        console.log('Cleaning up orphaned images...');
        const res = await pool.query('DELETE FROM product_images WHERE product_id IS NULL');
        console.log(`Deleted ${res.rowCount} orphaned images.`);
    } catch (e) {
        console.error(e);
    } finally {
        pool.end();
    }
}

cleanup();
