import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'f3a4b6c8d0e2f4a6b8c0d2e4f6a8b0c2';

export async function GET(req) {
  try {
    const authCookie = req.cookies.get('auth');
    if (!authCookie || !authCookie.value) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    let decoded;
    try {
      decoded = jwt.verify(authCookie.value, JWT_SECRET);
    } catch (err) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    if (decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden. Admin access required' }, { status: 403 });
    }

    await dbConnect();
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Admin Get Users Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
