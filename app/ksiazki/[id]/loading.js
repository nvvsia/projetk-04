export default function LoadingKsiazka() {
    return (
        <div className="max-w-2xl mx-auto p-6 animate-pulse">
            <div className="h-4 w-32 bg-gray-200 rounded mb-4"></div>
            <div className="p-6 border rounded-lg space-y-3">
                <div className="h-7 w-2/3 bg-gray-300 rounded"></div>
                <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
                <div className="h-5 w-1/4 bg-gray-200 rounded mt-4"></div>
            </div>
        </div>
    );
}