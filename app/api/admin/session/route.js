import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
    const cookieStore = await cookies();
    cookieStore.delete('admin_session');
    return NextResponse.json({ success: true });
}

export async function GET() {
    const cookieStore = await cookies();
    const session = cookieStore.get('admin_session');
    if (!session) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    try {
        const user = JSON.parse(session.value);
        return NextResponse.json({ authenticated: true, user });
    } catch {
        return NextResponse.json({ authenticated: false }, { status: 401 });
    }
}
