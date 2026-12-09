import 'dotenv/config';
import jwt, { JwtPayload } from "jsonwebtoken";
import { supabase } from '../lib/client.js';
interface AuthPayload extends JwtPayload {
    userId: string;
    email: string;
    name: string
}

function getCookie(req: Request, name: string): string | null {
    const cookieHeader = req.headers.get("cookie");
    if (!cookieHeader) return null;

    for (const cookie of cookieHeader.split(";")) {
        const [key, ...val] = cookie.trim().split("=");
        if (key === name) {
            return decodeURIComponent(val.join("="));
        }
    }
    return null;
}

export async function GET(req: Request): Promise<Response> {
    // 1. Read token from cookie
    const token = getCookie(req, "auth_token");
    if (!token) {
        return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    // 2. Verify JWT signature & expiration
    let decoded: AuthPayload;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET!) as AuthPayload;
    } catch {
        return Response.json({ success: false, message: "Invalid or expired token" }, { status: 401 });
    }

    // 3. Verify the specific user row still exists in Supabase
    const { data: user, error } = await supabase
        .from("users")
        .select("id, email, name") // Add any other safe columns you need (e.g., name, role)
        .eq("id", decoded.userId)
        .maybeSingle();

    if (error || !user) {
        return Response.json(
            { success: false, message: "User no longer exists" },
            {
                status: 401,
                headers: {
                    "Set-Cookie": "auth_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
                },
            },
        );
    }

    // 4. Return fresh user data directly from the DB
    return Response.json({ success: true, user }, { status: 200 });
}
