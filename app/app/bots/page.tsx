"use client";

import { useEffect, useState } from "react";

type Bot = {
    id: string;
    name: string;
    purpose: string;
    tone: string;
    createdAt: string;
};

const STORAGE_KEY = "botify_bots_v1";

export default function BotsPage() {
    const [open, setOpen] = useState(false);

    const [name, setName] = useState("");
    const [purpose, setPurpose] = useState("");
    const [tone, setTone] = useState("Friendly");

    const [bots, setBots] = useState<Bot[]>([]);

    // Load bots from browser storage
    useEffect(() => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            try {
                setBots(JSON.parse(raw));
            } catch {
                setBots([]);
            }
        }
    }, []);

    // Save bots to browser storage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bots));
    }, [bots]);

    function resetForm() {
        setName("");
        setPurpose("");
        setTone("Friendly");
    }

    function closeModal() {
        setOpen(false);
        resetForm();
    }

    function createBot() {
        if (!name.trim()) return alert("Please enter a bot name.");
        if (!purpose.trim()) return alert("Please enter a purpose.");

        const newBot: Bot = {
            id: crypto.randomUUID(),
            name: name.trim(),
            purpose: purpose.trim(),
            tone,
            createdAt: new Date().toISOString(),
        };

        setBots([newBot, ...bots]);
        closeModal();
    }

    function deleteBot(id: string) {
        const ok = confirm("Delete this bot?");
        if (!ok) return;
        setBots(bots.filter((b) => b.id !== id));
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Bots</h1>

                <button
                    onClick={() => setOpen(true)}
                    className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                >
                    + Create Bot
                </button>
            </div>

            {/* Empty state */}
            {bots.length === 0 && (
                <div className="bg-white rounded shadow p-6">
                    <p className="text-gray-600">
                        You don’t have any bots yet. Click <b>Create Bot</b> to make your
                        first one.
                    </p>

                    <button
                        onClick={() => setOpen(true)}
                        className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                    >
                        Create Bot
                    </button>
                </div>
            )}

            {/* Bots grid */}
            {bots.length > 0 && (
                <div className="grid grid-cols-3 gap-6">
                    {/* Create card */}
                    <div
                        onClick={() => setOpen(true)}
                        className="cursor-pointer bg-white rounded shadow p-6 border-2 border-dashed border-gray-300 hover:bg-gray-50"
                    >
                        <h2 className="font-semibold mb-2">Create new bot</h2>
                        <p className="text-gray-600 text-sm">
                            Add another bot for a different use-case.
                        </p>
                    </div>

                    {/* Bot cards */}
                    {bots.map((bot) => (
                        <div key={bot.id} className="bg-white rounded shadow p-6">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h2 className="font-semibold text-lg">{bot.name}</h2>
                                    <p className="text-gray-600 text-sm mt-1">{bot.purpose}</p>
                                </div>

                                <button
                                    onClick={() => deleteBot(bot.id)}
                                    className="text-sm border px-3 py-1 rounded hover:bg-gray-50"
                                >
                                    Delete
                                </button>
                            </div>

                            <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                                <span>Tone: {bot.tone}</span>
                                <span>
                                    {new Date(bot.createdAt).toLocaleDateString(undefined, {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </span>
                            </div>

                            <button
                                onClick={() => (window.location.href = `/app/bots/${bot.id}/builder`)}
                                className="mt-4 w-full bg-black text-white py-2 rounded hover:bg-gray-800"
                            >
                                Open Builder
                            </button>

                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {open && (
                <div
                    onClick={closeModal}
                    className="fixed inset-0 bg-black/40 flex items-center justify-center"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-lg w-[420px] p-6"
                    >
                        <h2 className="text-xl font-bold mb-4">Create New Bot</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-600">Bot Name</label>
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g., Support Assistant"
                                    className="w-full border p-2 rounded mt-1"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600">Purpose</label>
                                <input
                                    value={purpose}
                                    onChange={(e) => setPurpose(e.target.value)}
                                    placeholder="e.g., Answer FAQs and reduce tickets"
                                    className="w-full border p-2 rounded mt-1"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-gray-600">Tone</label>
                                <select
                                    value={tone}
                                    onChange={(e) => setTone(e.target.value)}
                                    className="w-full border p-2 rounded mt-1"
                                >
                                    <option>Friendly</option>
                                    <option>Professional</option>
                                    <option>Strict</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-6">
                            <button onClick={closeModal} className="px-4 py-2 border rounded">
                                Cancel
                            </button>

                            <button
                                onClick={createBot}
                                className="px-4 py-2 bg-black text-white rounded"
                            >
                                Create
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
