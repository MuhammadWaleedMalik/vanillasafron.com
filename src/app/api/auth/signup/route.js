import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const { name, email, password, fullName, description, experience, age } = body;

    // Validation
    if (!name || !email || !password || !fullName) {
      return NextResponse.json({ error: 'Missing required fields: username, email, password, and fullName' }, { status: 400 });
    }

    // Check if user already exists
    const emailExists = await User.findOne({ email: email.toLowerCase() });
    if (emailExists) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 400 });
    }

    const usernameExists = await User.findOne({ name });
    if (usernameExists) {
      return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      fullName,
      description: description || '',
      experience: experience || '',
      age: age ? Number(age) : null,
      role: 'user', // Default role
    });

    await newUser.save();

    return NextResponse.json({ message: 'User created successfully' }, { status: 201 });
  } catch (error) {
    console.error('Signup API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
