const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const db = require('./services/db');
const contactRoutes = require('./routes/contacts');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

async function initDatabase() {
  try {
    const schemaPath = path.join(__dirname, 'database', 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    // SQLite lo multiple statements run cheyyadaniki split cheddam
    const statements = schemaSql.split(';').filter(stmt => stmt.trim() !== '');
    for (let stmt of statements) {
      await db.query(stmt);
    }
    console.log('Database tables created successfully!');
  } catch (err) {
    console.error('Database error details:', err.message);
  }
}

app.use('/api/contacts', contactRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    project: 'ClientSphere - Project 06',
    message: 'Backend API is running smoothly!',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, async () => {
  console.log(`ClientSphere backend server is running on port ${PORT}`);
  await initDatabase();
});