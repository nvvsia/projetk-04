import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ReserveForm } from "./ReserveForm";

export default async function RezerwujKsiazkePage({ params, searchParams }) {
  const { id } = await params;
  const resolvedSearchParams = await searchParams;
  const ksiazkaId = Number(id);

  if (!Number.isInteger(ksiazkaId) || ksiazkaId <= 0) {
    notFound();
  }

  const ksiazka = await prisma.ksiazka.findUnique({
    where: { id: ksiazkaId },
  });

  if (!ksiazka) {
    notFound();
  }

  const poRezerwacji = resolvedSearchParams?.zarezerwowano === "1";

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-xl">
        <Link
          href={`/ksiazki/${ksiazka.id}`}
          className="mb-6 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          ← Wróć do szczegółów książki
        </Link>

        <div className="rounded-xl bg-white p-6 shadow-md">
          <p className="text-sm font-medium text-gray-500">Formularz rezerwacji</p>
          <h1 className="mt-1 text-2xl font-bold text-gray-800">{ksiazka.tytul}</h1>
          <p className="mt-1 text-gray-600">Autor: {ksiazka.autor}</p>

          <div className="mt-4">
            <span
              className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                ksiazka.dostepna
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {ksiazka.dostepna ? "Dostępna" : "Niedostępna"}
            </span>
          </div>

          {poRezerwacji && (
            <div
              role="status"
              className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800"
            >
              Rezerwacja zapisana. Status książki zmienił się na{" "}
              <strong>niedostępna</strong>.
            </div>
          )}

          {ksiazka.dostepna ? (
            <div className="mt-6">
              <ReserveForm ksiazkaId={ksiazka.id} />
            </div>
          ) : (
            <p className="mt-6 text-sm text-gray-600">
              Ta książka ma obecnie status <strong>niedostępna</strong> i nie można jej
              ponownie zarezerwować.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}