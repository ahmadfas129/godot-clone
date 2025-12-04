import { NextRequest, NextResponse } from 'next/server';
import { invalidateToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const token = request.cookies.get('auth_token')?.value;

        if (token) {
            // Invalidate the session in database
            await invalidateToken(token);
        }

        // Create response
        const response = NextResponse.json({ success: true });

        // Clear the cookie
        response.cookies.delete('auth_token');

        return response;
    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
