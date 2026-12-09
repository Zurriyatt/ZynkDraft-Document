import 'dotenv/config';

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from '../lib/client.js';
export async function POST(req: Request): Promise<Response> {
  try {
    const {email, password, name } = await req.json();

    if (!name || !email || !password || password.length < 8 || name.length < 3 || name.length > 15) {
      return Response.json(
        { success: false, message: 'Valid email, password (min 8 chars) and name (min : 3char and max 15 char) required'  },
        { status: 400 }
      );
    }

    // 1. Check if user already exists in Supabase
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existingUser) {
      return Response.json(
        { success: false, message: 'Email already registered' },
        { status: 409 }
      );
    }

    // 2. Hash password and insert new user into Supabase
    const hashedPassword = await bcrypt.hash(password, 10);

    const { data: newUser, error } = await supabase
      .from('users')
      .insert({ email, password: hashedPassword, name : name })
      .select('id, email, name')
      .single();

    if (error || !newUser) {
      return Response.json(
        { success: false, message: error?.message || 'Failed to create user' },
        { status: 500 }
      );
    }

    // 3. Sign JWT & set HttpOnly cookie
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    );

    const isProd = process.env.NODE_ENV === 'production';
    const cookie = [
      `auth_token=${encodeURIComponent(token)}`,
      'Path=/',
      'HttpOnly',
      'SameSite=Lax',
      `Max-Age=${60 * 60 * 24 * 7}`,
      isProd ? 'Secure' : '',
    ]
      .filter(Boolean)
      .join('; ');

    return Response.json(
      { success: true, user: { id: newUser.id, email: newUser.email, name: newUser.name } },
      {
        status: 201,
        headers: { 'Set-Cookie': cookie },
      }
    );
  } catch {
    return Response.json(
      { success: false, message: 'Invalid request body' },
      { status: 400 }
    );
  }
}
