import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'f3a4b6c8d0e2f4a6b8c0d2e4f6a8b0c2';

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

    if (decoded.role === 'admin') {
      return NextResponse.json({ error: 'Admins cannot select packages' }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();
    const { plan, cardDetails } = body;

    if (!['basic', 'standard', 'premium'].includes(plan)) {
      return NextResponse.json({ error: 'Invalid plan selected' }, { status: 400 });
    }

    if (!cardDetails || !cardDetails.cardNumber || !cardDetails.cardExpiry || !cardDetails.cardCVC || !cardDetails.cardHolderName) {
      return NextResponse.json({ error: 'All card credentials are required' }, { status: 400 });
    }

    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    user.package = plan;
    user.packageStatus = 'active';
    user.cardDetails = {
      cardNumber: cardDetails.cardNumber.replace(/\s+/g, ''),
      cardExpiry: cardDetails.cardExpiry,
      cardCVC: cardDetails.cardCVC,
      cardHolderName: cardDetails.cardHolderName,
    };

    await user.save();

    return NextResponse.json({
      message: `Successfully subscribed to the ${plan} package!`,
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
    console.error('Package API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
