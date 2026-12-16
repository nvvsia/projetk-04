'use client';

export default function ErrorKsiazka({ error, reset }) {
    return (
        <div className="max-w-xl mx-auto p-6 text-center border border-red-200 rounded-lg bg-red-50">
            <h2 className="text-xl font-bold text-red-700">Wystąpił błąd</h2>
            <p className="text-gray-700 mt-2">
                Nie udało się załadować szczegółów książki.
            </p>
            <button
                onClick={() => reset()}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
                Spróbuj ponownie
            </button>
        </div>
    );
}