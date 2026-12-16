import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ksiazkiMock } from '@/app/api/ksiazki/route';

export default async function SzczegolyKsiazkiPage({ params }) {
    const { id } = await params;
    const ksiazkaId = Number(id);

    // Szukanie książki (później Osoba D podmieni to na zapytanie do Prismy)
    const ksiazka = ksiazkiMock.find((k) => k.id === ksiazkaId);

    // Jeśli ID nie istnieje lub nie jest liczbą -> pokaż stronę 404
    if (!ksiazka) {
        notFound();
    }

    return (
        <main className="max-w-2xl mx-auto p-6">
            <Link href="/ksiazki" className="text-blue-600 hover:underline text-sm">
                ← Powrót do katalogu
            </Link>

            <div className="mt-4 p-6 border rounded-lg shadow-sm bg-white">
                <h1 className="text-2xl font-bold">{ksiazka.tytul}</h1>
                <p className="text-gray-600 mt-1">Autor: {ksiazka.autor}</p>

                <div className="mt-4">
                    <span className="font-semibold">Status: </span>
                    {ksiazka.dostepna ? (
                        <span className="text-green-600 font-medium">Dostępna</span>
                    ) : (
                        <span className="text-red-600 font-medium">Niedostępna</span>
                    )}
                </div>

                {ksiazka.dostepna && (
                    <div className="mt-6">
                        <Link
                            href={`/ksiazki/${ksiazka.id}/rezerwuj`}
                            className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            Zarezerwuj książkę
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
}