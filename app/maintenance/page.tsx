export default function MaintenancePage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-6 text-center text-white">
            <div className="max-w-lg">
                <h1 className="mb-4 text-4xl font-bold">
                    We'll Be Back Soon!
                </h1>

                <p className="mb-6 text-gray-400">
                    Our website is currently undergoing scheduled maintenance.
                    We're working to improve your experience.
                </p>

                <p className="text-sm text-gray-500">
                    Thank you for your patience.
                </p>
            </div>
        </main>
    );
}