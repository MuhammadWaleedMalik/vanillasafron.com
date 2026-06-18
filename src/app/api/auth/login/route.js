import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'f3a4b6c8d0e2f4a6b8c0d2e4f6a8b0c2';

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@gmail.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin@123456';

    // Check if it is admin login
    if (cleanEmail === adminEmail && password === adminPassword) {
      const payload = {
        userId: 'admin',
        email: adminEmail,
        role: 'admin',
        fullName: 'System Admin',
      };

      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

      const response = NextResponse.json({
        message: 'Admin login successful',
        user: {
          id: 'admin',
          email: adminEmail,
          fullName: 'System Admin',
          role: 'admin',
        },
      });

      response.cookies.set('auth', token, {
        httpOnly: false,
        path: '/',
        maxAge: 60 * 60 * 24, // 1 day
        sameSite: 'lax',
      });

      return response;
    }

    // Regular User lookup
    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Generate token
    const payload = {
      userId: user._id,
      email: user.email,
      role: 'user',
      fullName: user.fullName,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

    const response = NextResponse.json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        package: user.package,
        packageStatus: user.packageStatus,
        description: user.description,
        experience: user.experience,
        age: user.age,
      },
    });

    response.cookies.set('auth', token, {
      httpOnly: false,
      path: '/',
      maxAge: 60 * 60 * 24,
      sameSite: 'lax',
    });

    return response;
  } catch (error) {
    console.error('Login API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
