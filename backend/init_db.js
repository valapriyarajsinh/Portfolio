require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function initDB() {
  console.log('🔄 Initializing database...');
  
  let connection;
  try {
    // Determine if we need to create the DB first (only for local development)
    const isCloud = process.env.DB_HOST !== 'localhost' && process.env.DB_HOST !== '127.0.0.1';
    
    if (!isCloud) {
      connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
      });
      
      const dbName = process.env.DB_NAME || 'portfolio_db';
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
      console.log(`✅ Database \`${dbName}\` created or already exists.`);
      await connection.query(`USE \`${dbName}\`;`);
    } else {
      connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
      });
      console.log(`✅ Connected to cloud database \`${process.env.DB_NAME}\`.`);
    }

    // Read schema and seed files
    const schemaPath = path.join(__dirname, '../Database/schema.sql');
    const seedPath = path.join(__dirname, '../Database/seed.sql');
    
    if (fs.existsSync(schemaPath)) {
      const schemaSql = fs.readFileSync(schemaPath, 'utf8');
      const statements = schemaSql.split(';').filter(stmt => stmt.trim() !== '');
      for (const statement of statements) {
        await connection.query(statement);
      }
      console.log('✅ Schema imported successfully.');
    } else {
      console.warn('⚠️ schema.sql not found.');
    }

    if (fs.existsSync(seedPath)) {
      const seedSql = fs.readFileSync(seedPath, 'utf8');
      const statements = seedSql.split(';').filter(stmt => stmt.trim() !== '');
      for (const statement of statements) {
        await connection.query(statement);
      }
      console.log('✅ Seed data imported successfully.');
    } else {
      console.warn('⚠️ seed.sql not found.');
    }

    console.log('🎉 Database initialization complete!');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
    process.exit(0);
  }
}

initDB();
