import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

export const pool = mysql.createPool({
  host: process.env.TIDB_HOST,
  port: process.env.TIDB_PORT,
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// A simple test function to log if it works
export const checkConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to TiDB successfully!');
    connection.release();
  } catch (error) {
    console.error('❌ TiDB connection failed:', error.message);
  }
};
