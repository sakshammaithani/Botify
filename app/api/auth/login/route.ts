import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getJwtSecret } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
    try {
        const { email, password } = (await req.json()) as {
            email?: string;
            password?: string;
        };

        if (!email || !password) {
            return NextResponse.json({ error: "Email and password required" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role, email: user.email },
            getJwtSecret(),
            { expiresIn: "7d" }
        );

        const res = NextResponse.json({
            user: { id: user.id, email: user.email, name: user.name, role: user.role },
        });

        res.cookies.set({
            name: "botify_token",
            value: token,
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return res;
    } catch {
        return NextResponse.json({ error: "Login failed" }, { status: 500 });
    }
}
