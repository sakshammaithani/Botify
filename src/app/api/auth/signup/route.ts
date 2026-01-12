import { prisma } from "../../../../lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    const { name, email, password } = await req.json();

    if (!email || !password) {
        return Response.json({ error: "Email and password required" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        return Response.json({ error: "Email already exists" }, { status: 409 });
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

    return Response.json({ user });
}
