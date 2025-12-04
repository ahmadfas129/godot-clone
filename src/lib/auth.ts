import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { createSession, getSessionByToken, deleteSession, getUserById } from './db';

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || 'your-secret-key-change-this-in-production'
);

const SALT_ROUNDS = 10;
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

export interface JWTPayload {
    userId: number;
    email: string;
}

// Password hashing
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
}

// JWT token generation and verification
export async function generateToken(userId: number, email: string): Promise<string> {
    const token = await new SignJWT({ userId, email } as JWTPayload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(JWT_SECRET);

    // Store session in database
    const expiresAt = new Date(Date.now() + SESSION_DURATION);
    createSession(userId, token, expiresAt);

    return token;
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
    try {
        // Verify JWT signature
        const { payload } = await jwtVerify(token, JWT_SECRET);

        // Check if session exists in database
        const session = getSessionByToken(token);
        if (!session) {
            return null;
        }

        return payload as unknown as JWTPayload;
    } catch (error) {
        console.error('Token verification failed:', error);
        return null;
    }
}

export async function invalidateToken(token: string): Promise<void> {
    deleteSession(token);
}

// Get user from token
export async function getUserFromToken(token: string) {
    const payload = await verifyToken(token);
    if (!payload) {
        return null;
    }

    return getUserById(payload.userId);
}

// Validation helpers
export function validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function validatePassword(password: string): { valid: boolean; message?: string } {
    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one lowercase letter' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one number' };
    }
    return { valid: true };
}
