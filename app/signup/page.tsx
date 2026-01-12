"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            const data = (await res.json()) as { error?: string };
            if (!res.ok) {
                setError(data.error || "Signup failed");
                return;
            }

            router.replace("/login");
        } catch {
            setError("Signup failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-md w-[420px]">
                <h1 className="text-2xl font-bold mb-2">Sign Up</h1>
                <p className="text-gray-600 mb-6">Create your account.</p>

                {error && (
                    <div className="mb-4 p-3 rounded border border-red-200 bg-red-50 text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={onSubmit} className="space-y-4">
                    <div>
                        <label className="text-sm text-gray-600">Name</label>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border p-2 rounded mt-1"
                            placeholder="Your name"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border p-2 rounded mt-1"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border p-2 rounded mt-1"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full border p-2 rounded mt-1"
                            required
                        />
                    </div>

                    <button
                        disabled={loading}
                        className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 disabled:opacity-60"
                        type="submit"
                    >
                        {loading ? "Creating..." : "Create account"}
                    </button>
                </form>

                <div className="mt-4 text-sm text-center text-gray-600">
                    Already have an account?{" "}
                    <a className="underline" href="/login">
                        Login
                    </a>
                </div>
            </div>
        </main>
    );
}
