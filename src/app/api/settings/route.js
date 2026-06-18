import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Settings from '@/models/Settings';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'f3a4b6c8d0e2f4a6b8c0d2e4f6a8b0c2';

export async function GET() {
  try {
    await dbConnect();
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({
        contactEmail: 'info@vanillasaffronimports.com',
        contactPhone: '+1 (415) 555-0199',
        contactAddress: 'San Francisco, California, USA',
      });
      await settings.save();
    }
    return NextResponse.json({ settings });
  } catch (error) {
    console.error('Get Settings API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req) {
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
    const body = await req.json();
    const { contactEmail, contactPhone, contactAddress } = body;

    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings();
    }

    if (contactEmail !== undefined) settings.contactEmail = contactEmail;
    if (contactPhone !== undefined) settings.contactPhone = contactPhone;
    if (contactAddress !== undefined) settings.contactAddress = contactAddress;

    await settings.save();

    return NextResponse.json({ message: 'Settings updated successfully', settings });
  } catch (error) {
    console.error('Update Settings API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
