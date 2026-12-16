import Link from 'next/link';

export default function KsiazkaNotFound() {
    return (
        <div className="max-w-xl mx-auto p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-800">Nie znaleziono książki</h2>
            <p className="text-gray-600 mt-2">
                Książka o podanym identyfikatorze nie istnieje w naszym katalogu.
            </p>
            <Link
                href="/ksiazki"
                className="mt-4 inline-block text-blue-600 hover:underline"
            >
                Wróć do listy książek
            </Link>
        </div>
    );
}