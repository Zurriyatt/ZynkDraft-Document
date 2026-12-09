import 'dotenv/config'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from '../lib/client.js';
export async function POST(req: Request): Promise<Response> {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return Response.json(
        { success: false, message: 'Email and password are required' },
        { status: 400 }
      );
    }

    // 1. Fetch user by email from Supabase
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, password, name')
      .eq('email', email)
      .maybeSingle();

    if (error || !user || !(await bcrypt.compare(password, user.password))) {
      return Response.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 2. Sign JWT & set HttpOnly cookie
    const token = jwt.sign(
      { userId: user.id, email: user.email },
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
      { success: true, user: { id: user.id, email: user.email, name: user.name } },
      {
        status: 200,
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
