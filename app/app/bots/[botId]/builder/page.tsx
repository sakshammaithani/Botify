"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

/* ---------------- TYPES ---------------- */

type KnowledgeItem = {
    id: string;
    name: string;
    size: number;
    type: string;
    addedAt: string;
};

type Bot = {
    id: string;
    name: string;
    purpose: string;
    tone: string;
    createdAt: string;
    instructions?: string;
    knowledge?: KnowledgeItem[];
};

type Tab = "instructions" | "knowledge" | "test" | "deploy";

const STORAGE_KEY = "botify_bots_v1";

/* ---------------- PAGE ---------------- */

export default function BotBuilderPage() {
    const params = useParams();
    const router = useRouter();
    const botId = params.botId as string;

    const [bot, setBot] = useState<Bot | null>(null);
    const [tab, setTab] = useState<Tab>("instructions");

    useEffect(() => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;

        try {
            const list: Bot[] = JSON.parse(raw);
            setBot(list.find((b) => b.id === botId) || null);
        } catch {
            setBot(null);
        }
    }, [botId]);

    if (!bot) {
        return (
            <div className="bg-white p-6 rounded shadow">
                <h1 className="text-xl font-bold mb-2">Bot not found</h1>
                <button
                    onClick={() => router.push("/app/bots")}
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    Back to Bots
                </button>
            </div>
        );
    }

    const tabClass = (key: Tab) =>
        `px-4 py-2 rounded ${tab === key ? "bg-black text-white" : "bg-white border hover:bg-gray-50"
        }`;

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold">{bot.name}</h1>
                    <p className="text-gray-600">{bot.purpose}</p>
                </div>

                <button
                    onClick={() => router.push("/app/bots")}
                    className="border px-4 py-2 rounded hover:bg-gray-50"
                >
                    ← Back
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">
                <button onClick={() => setTab("instructions")} className={tabClass("instructions")}>
                    Instructions
                </button>
                <button onClick={() => setTab("knowledge")} className={tabClass("knowledge")}>
                    Knowledge
                </button>
                <button onClick={() => setTab("test")} className={tabClass("test")}>
                    Test Chat
                </button>
                <button onClick={() => setTab("deploy")} className={tabClass("deploy")}>
                    Deploy
                </button>
            </div>

            {/* Content */}
            {tab === "instructions" && <InstructionsTab bot={bot} onUpdateBot={setBot} />}
            {tab === "knowledge" && <KnowledgeTab bot={bot} onUpdateBot={setBot} />}
            {tab === "test" && <TestChatTab bot={bot} />}
            {tab === "deploy" && <DeployTab botId={bot.id} />}
        </div>
    );
}

/* ---------------- INSTRUCTIONS ---------------- */

function InstructionsTab({
    bot,
    onUpdateBot,
}: {
    bot: Bot;
    onUpdateBot: (b: Bot) => void;
}) {
    const [name, setName] = useState(bot.name);
    const [purpose, setPurpose] = useState(bot.purpose);
    const [tone, setTone] = useState(bot.tone);
    const [text, setText] = useState(bot.instructions ?? "");

    useEffect(() => {
        setName(bot.name);
        setPurpose(bot.purpose);
        setTone(bot.tone);
        setText(bot.instructions ?? "");
    }, [bot.id]);

    function save() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;

        const list: Bot[] = JSON.parse(raw);
        const updated = list.map((b) =>
            b.id === bot.id
                ? { ...b, name, purpose, tone, instructions: text }
                : b
        );

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        onUpdateBot({ ...bot, name, purpose, tone, instructions: text });
        alert("Saved!");
    }

    return (
        <div className="bg-white p-6 rounded shadow space-y-4">
            <h2 className="text-lg font-semibold">Bot Settings</h2>

            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border p-2 rounded" />
            <input value={purpose} onChange={(e) => setPurpose(e.target.value)} className="w-full border p-2 rounded" />

            <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full border p-2 rounded">
                <option>Friendly</option>
                <option>Professional</option>
                <option>Strict</option>
            </select>

            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full border p-3 rounded min-h-[160px]"
                placeholder="Bot behavior instructions"
            />

            <button onClick={save} className="bg-black text-white px-4 py-2 rounded">
                Save Changes
            </button>
        </div>
    );
}

/* ---------------- KNOWLEDGE ---------------- */

function KnowledgeTab({
    bot,
    onUpdateBot,
}: {
    bot: Bot;
    onUpdateBot: (b: Bot) => void;
}) {
    const items = bot.knowledge ?? [];

    function save(updated: KnowledgeItem[]) {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;

        const list: Bot[] = JSON.parse(raw);
        const newList = list.map((b) =>
            b.id === bot.id ? { ...b, knowledge: updated } : b
        );

        localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
        onUpdateBot({ ...bot, knowledge: updated });
    }

    function upload(e: React.ChangeEvent<HTMLInputElement>) {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        const newItems: KnowledgeItem[] = files.map((f) => ({
            id: crypto.randomUUID(),
            name: f.name,
            size: f.size,
            type: f.type || "file",
            addedAt: new Date().toISOString(),
        }));

        save([...newItems, ...items]);
        e.target.value = "";
    }

    return (
        <div className="bg-white p-6 rounded shadow">
            <input type="file" multiple onChange={upload} />

            <div className="mt-4 space-y-2">
                {items.map((f) => (
                    <div key={f.id} className="border p-3 rounded flex justify-between">
                        <span>{f.name}</span>
                        <button
                            onClick={() => save(items.filter((x) => x.id !== f.id))}
                            className="text-sm border px-2 rounded"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ---------------- TEST CHAT ---------------- */

function TestChatTab({ bot }: { bot: Bot }) {
    const [input, setInput] = useState("");
    const [msgs, setMsgs] = useState<{ role: string; text: string }[]>([]);

    function send() {
        if (!input.trim()) return;
        const text = input;
        setInput("");
        setMsgs((m) => [...m, { role: "user", text }]);
        setTimeout(() => {
            setMsgs((m) => [...m, { role: "assistant", text: `(${bot.tone}) ${text}` }]);
        }, 300);
    }

    return (
        <div className="bg-white p-6 rounded shadow">
            <div className="h-64 overflow-auto border p-3 mb-3">
                {msgs.map((m, i) => (
                    <div key={i} className={m.role === "user" ? "text-right" : ""}>
                        <p className="text-sm">{m.text}</p>
                    </div>
                ))}
            </div>

            <div className="flex gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 border p-2 rounded" />
                <button onClick={send} className="bg-black text-white px-4 rounded">Send</button>
            </div>
        </div>
    );
}

/* ---------------- DEPLOY ---------------- */

function DeployTab({ botId }: { botId: string }) {
    return (
        <div className="bg-white p-6 rounded shadow">
            <pre>{`<script src="botify.js" data-bot="${botId}"></script>`}</pre>
        </div>
    );
}
