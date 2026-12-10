import 'dotenv/config';
import jwt, { JwtPayload } from "jsonwebtoken";
import { supabase } from "../lib/client.js";

interface AuthPayload extends JwtPayload { userId: string; }

function getCookie(req: Request, name: string): string | null {
    const cookieHeader = req.headers.get("cookie");
    if (!cookieHeader) return null;
    for (const cookie of cookieHeader.split(";")) {
        const [key, ...val] = cookie.trim().split("=");
        if (key === name) return decodeURIComponent(val.join("="));
    }
    return null;
}

function getUser(req: Request) {
    const token = getCookie(req, "auth_token");
    if (!token) return null;
    try { return jwt.verify(token, process.env.JWT_SECRET!) as AuthPayload; } catch { return null; }
}

// FETCH DOCUMENTS
export async function GET(req: Request): Promise<Response> {
    const user = getUser(req);
    if (!user) return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });

    const { data, error } = await supabase
        .from('documents')
        .select('*')
        .or(`owner_id.eq.${user.userId},shared_with.cs.{${user.userId}}`);

    if (error) return Response.json({ success: false, message: error.message }, { status: 500 });
    return Response.json({ success: true, documents: data }, { status: 200 });
}

// CREATE OR UPDATE DOCUMENT
export async function POST(req: Request): Promise<Response> {
    const user = getUser(req);
    if (!user) return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });

    try {
        const doc = await req.json();
        
        // Ensure they are the owner
        if (doc.owner !== user.userId) {
            return Response.json({ success: false, message: "Forbidden" }, { status: 403 });
        }

        const { error } = await supabase.from('documents').upsert({
            id: doc.id,
            title: doc.title,
            html: doc.html,
            owner_id: doc.owner,
            shared_with: doc.shared
        });

        if (error) throw error;
        return Response.json({ success: true }, { status: 200 });
    } catch (err) {
        return Response.json({ success: false, message: "Server error" }, { status: 500 });
    }
}