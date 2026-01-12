export default function AppDashboard() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

            <div className="grid grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded shadow">
                    <h2 className="font-semibold">Total Bots</h2>
                    <p className="text-2xl mt-2">0</p>
                </div>

                <div className="bg-white p-6 rounded shadow">
                    <h2 className="font-semibold">Conversations</h2>
                    <p className="text-2xl mt-2">0</p>
                </div>

                <div className="bg-white p-6 rounded shadow">
                    <h2 className="font-semibold">Status</h2>
                    <p className="text-green-600 mt-2">Active</p>
                </div>
            </div>
        </div>
    );
}
