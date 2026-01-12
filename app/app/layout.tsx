export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-60 bg-black text-white p-6">
                <h2 className="text-xl font-bold mb-8">Botify</h2>

                <nav className="space-y-4">
                    <a href="/app" className="block hover:text-gray-300">
                        Dashboard
                    </a>
                    <a href="/app/bots" className="block hover:text-gray-300">
                        Bots
                    </a>
                    <a href="/app/analytics" className="block hover:text-gray-300">
                        Analytics
                    </a>
                    <a href="/app/settings" className="block hover:text-gray-300">
                        Settings
                    </a>

                    <form
                        action="/api/auth/logout"
                        method="post"
                        className="pt-6"
                    >
                        <button
                            type="submit"
                            className="w-full text-left hover:text-gray-300"
                        >
                            Logout
                        </button>
                    </form>
                </nav>
            </aside>

            {/* Main content */}
            <main className="flex-1 p-8">{children}</main>
        </div>
    );
}
