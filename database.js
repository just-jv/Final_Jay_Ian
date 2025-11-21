import { openDatabaseSync } from 'expo-sqlite';

// Open or create the database
const db = openDatabaseSync('users.db');

// Create the users table if it doesn't exist (with new columns included)
db.execSync(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    photo TEXT,
    bio TEXT,
    address TEXT,
    age INTEGER,
    gender TEXT
  );
`);

// ---- SAFETY CHECKS FOR MISSING COLUMNS ----

// Check for 'photo'
try { db.getFirstSync("SELECT photo FROM users LIMIT 1"); }
catch { db.execSync(`ALTER TABLE users ADD COLUMN photo TEXT;`); }

// Check for 'bio'
try { db.getFirstSync("SELECT bio FROM users LIMIT 1"); }
catch { db.execSync(`ALTER TABLE users ADD COLUMN bio TEXT;`); }

// Check for 'address'
try { db.getFirstSync("SELECT address FROM users LIMIT 1"); }
catch { db.execSync(`ALTER TABLE users ADD COLUMN address TEXT;`); }

// Check for 'age'
try { db.getFirstSync("SELECT age FROM users LIMIT 1"); }
catch { db.execSync(`ALTER TABLE users ADD COLUMN age INTEGER;`); }

// Check for 'gender'
try { db.getFirstSync("SELECT gender FROM users LIMIT 1"); }
catch { db.execSync(`ALTER TABLE users ADD COLUMN gender TEXT;`); }

// Create messages table
db.execSync(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender TEXT NOT NULL,
    receiver TEXT NOT NULL,
    message TEXT NOT NULL,
    timestamp TEXT NOT NULL
  );
`);

export default db;