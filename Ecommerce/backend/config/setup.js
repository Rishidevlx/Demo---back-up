import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config({ path: '../.env' }); // Adjust if needed

async function setupDatabase() {
  try {
    console.log("Connecting to TiDB Cloud...");
    const connection = await mysql.createConnection({
      host: process.env.TIDB_HOST,
      port: process.env.TIDB_PORT,
      user: process.env.TIDB_USER,
      password: process.env.TIDB_PASSWORD,
      ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true }
    });

    console.log("Creating database aasife_briyani_db if not exists...");
    await connection.query(`CREATE DATABASE IF NOT EXISTS aasife_briyani_db;`);
    await connection.query(`USE aasife_briyani_db;`);

    console.log("Creating Users table...");
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullName VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("Creating Products table...");
    await connection.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(50) NOT NULL,
        basePrice DECIMAL(10, 2) NOT NULL,
        description TEXT,
        imageURL VARCHAR(255),
        rating DECIMAL(3, 1) DEFAULT 4.5,
        reviewsCount INT DEFAULT 0,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("Creating Orders table...");
    await connection.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        userId INT,
        totalAmount DECIMAL(10, 2) NOT NULL,
        paymentMethod VARCHAR(50) NOT NULL,
        deliveryAddress TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Pending',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    console.log("Checking if initial products exist...");
    const [rows] = await connection.query(`SELECT COUNT(*) as count FROM products`);
    if (rows[0].count === 0) {
      console.log("Seeding initial products...");
      await connection.query(`
        INSERT INTO products (name, category, basePrice, description) VALUES
        ('Signature Chicken Briyani', 'Chicken', 180, 'Our famous chicken briyani made with premium seeraga samba rice and extremely tender chicken pieces.'),
        ('Classic Mutton Briyani', 'Mutton', 280, 'Rich, flavorful mutton briyani slow-cooked to perfection with premium spices.'),
        ('Special Fish Briyani', 'Fish', 250, 'Fresh seer fish marinated in secret coastal spices.')
      `);
      console.log("Initial products seeded!");
    }

    console.log("✅ Database and Tables ready!");
    await connection.end();
  } catch (error) {
    console.error("❌ Error setting up database:", error);
  }
}

setupDatabase();
