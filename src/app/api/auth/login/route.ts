import { prisma } from "../../../../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
    const { email, password } = await req.json();

    if (!email || !password) {
        return Response.json(
            { error: "Email and password required" },
            { status: 400 }
        );
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
        return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
        return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = jwt.sign(
        { userId: user.id, role: user.role, email: user.email },
        process.env.JWT_SECRET as string,
        { expiresIn: "7d" }
    );

    return new Response(
        JSON.stringify({
            user: { id: user.id, email: user.email, name: user.name, role: user.role },
        }),
        {
            status: 200,
            headers: {
                "Content-Type": "application/json",
                "Set-Cookie": `botify_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7
                    }`,
            },
        }
    );
}
