import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(req: Request) {
    try {
        const { name, email, password } = (await req.json()) as {
            name?: string;
            email?: string;
            password?: string;
        };

        if (!email || !password) {
            return NextResponse.json({ error: "Email and password required" }, { status: 400 });
        }

        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            return NextResponse.json({ error: "Email already exists" }, { status: 409 });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name: name || null,
                email,
                password: hashed,
                role: "USER",
            },
            select: { id: true, name: true, email: true, role: true, createdAt: true },
        });

        return NextResponse.json({ user }, { status: 201 });
    } catch (err) {
        console.error("Signup error:", err);

        const message =
            process.env.NODE_ENV !== "production" && err instanceof Error
                ? err.message
                : "Signup failed";

        return NextResponse.json({ error: message }, { status: 500 });
    }
}
