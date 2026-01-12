import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import { prisma } from "./prisma";

export type AuthUser = {
    id: string;
    email: string;
    name: string | null;
    role: string;
};

export function getJwtSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is not set");
    }
    return secret;
}

export function getTokenFromRequest(req: NextRequest): string | null {
    const token = req.cookies.get("botify_token")?.value;
    return token ?? null;
}

export async function getUserFromRequest(req: NextRequest): Promise<AuthUser | null> {
    const token = getTokenFromRequest(req);
    if (!token) return null;

    let decoded: unknown;
    try {
        decoded = jwt.verify(token, getJwtSecret());
    } catch {
        return null;
    }

    const payload = decoded as { userId?: string };
    if (!payload.userId) return null;

    const user = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
        },
    });

    return user;
}
