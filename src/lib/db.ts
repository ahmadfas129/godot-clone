import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'database.sqlite');
const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');

let db: Database.Database | null = null;

export function getDatabase(): Database.Database {
    if (!db) {
        db = new Database(dbPath);
        db.pragma('journal_mode = WAL');
        db.pragma('foreign_keys = ON');
    }
    return db;
}

export function initializeDatabase(): void {
    const database = getDatabase();

    if (fs.existsSync(schemaPath)) {
        const schema = fs.readFileSync(schemaPath, 'utf-8');
        database.exec(schema);
        console.log('Database initialized successfully');
    } else {
        console.warn('Schema file not found at:', schemaPath);
    }
}

export interface User {
    id: number;
    email: string;
    password_hash: string;
    name: string;
    created_at: string;
    updated_at: string;
}

export interface Session {
    id: number;
    user_id: number;
    token: string;
    expires_at: string;
    created_at: string;
}

// User queries
export function createUser(email: string, passwordHash: string, name: string): User {
    const db = getDatabase();
    const stmt = db.prepare(`
    INSERT INTO users (email, password_hash, name)
    VALUES (?, ?, ?)
  `);

    const result = stmt.run(email, passwordHash, name);
    return getUserById(Number(result.lastInsertRowid))!;
}

export function getUserById(id: number): User | null {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    return stmt.get(id) as User | null;
}

export function getUserByEmail(email: string): User | null {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as User | null;
}

// Session queries
export function createSession(userId: number, token: string, expiresAt: Date): Session {
    const db = getDatabase();
    const stmt = db.prepare(`
    INSERT INTO sessions (user_id, token, expires_at)
    VALUES (?, ?, ?)
  `);

    const result = stmt.run(userId, token, expiresAt.toISOString());
    return getSessionByToken(token)!;
}

export function getSessionByToken(token: string): Session | null {
    const db = getDatabase();
    const stmt = db.prepare("SELECT * FROM sessions WHERE token = ? AND expires_at > datetime('now')");
    return stmt.get(token) as Session | null;
}

export function deleteSession(token: string): void {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM sessions WHERE token = ?');
    stmt.run(token);
}

export function deleteExpiredSessions(): void {
    const db = getDatabase();
    const stmt = db.prepare("DELETE FROM sessions WHERE expires_at <= datetime('now')");
    stmt.run();
}
