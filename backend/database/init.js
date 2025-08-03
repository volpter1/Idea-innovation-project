import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, 'database.sqlite');

export const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('📁 Connected to SQLite database');
  }
});

export const initDatabase = () => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'individual',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Categories table
  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Ideas table
  db.run(`
    CREATE TABLE IF NOT EXISTS ideas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category_id INTEGER,
      user_id INTEGER NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories (id),
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  // Insert default categories
  const defaultCategories = [
    ['Artificial Intelligence', 'AI and machine learning solutions'],
    ['Aerospace Technology', 'Space and aviation innovations'],
    ['VLSI Design', 'Very Large Scale Integration circuits'],
    ['Cybersecurity', 'Information security solutions'],
    ['Defense Systems', 'Military and defense technologies'],
    ['Robotics', 'Automated systems and robotics'],
    ['Communication Systems', 'Secure communications and networking'],
    ['Materials Science', 'Advanced materials research'],
    ['Energy Systems', 'Power and energy solutions'],
    ['Quantum Computing', 'Quantum technology applications']
  ];

  const insertCategory = db.prepare(`
    INSERT OR IGNORE INTO categories (name, description) VALUES (?, ?)
  `);

  defaultCategories.forEach(([name, description]) => {
    insertCategory.run(name, description);
  });

  insertCategory.finalize();

  console.log('✅ Database initialized successfully');
};