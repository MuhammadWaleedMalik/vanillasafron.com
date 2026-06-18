import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'f3a4b6c8d0e2f4a6b8c0d2e4f6a8b0c2';

export async function DELETE(req, { params }) {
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

    // Await params to comply with Next.js App Router rules
    const { id } = await params;

    await dbConnect();
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Admin Delete User Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(req, { params }) {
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

    // Await params to comply with Next.js App Router rules
    const { id } = await params;

    await dbConnect();
    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Toggle packageStatus
    user.packageStatus = user.packageStatus === 'active' ? 'seized' : 'active';
    await user.save();

    return NextResponse.json({
      message: `User package is now ${user.packageStatus}`,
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
  } catch (error) {
    console.error('Admin Toggle Seize Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
