import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Simplified middleware - just let requests through
    // Authentication checks are handled on the client and API routes
    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};
