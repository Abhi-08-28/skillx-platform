import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Dummy user validation (replace with real DB/auth logic)
    if (email === 'user@example.com' && password === 'password123') {
      // Set a cookie or return a token as needed
      return NextResponse.json({ message: 'Login successful' }, { status: 200 });
    } else {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    console.error('Signin error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
