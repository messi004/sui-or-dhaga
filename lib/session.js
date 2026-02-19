import { getIronSession } from 'iron-session';

export const sessionOptions = {
    password: process.env.SESSION_SECRET || 'sui-or-dhaga-super-secret-session-key-2024',
    cookieName: 'sui-or-dhaga-admin-session',
    cookieOptions: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 24 hours
    },
};

export async function getSession(req, res) {
    return getIronSession(req, res, sessionOptions);
}
