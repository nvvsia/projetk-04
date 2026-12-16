
"use client";

import { useState } from "react";
import Link from "next/link";

const ksiazki = [
  {
    id: 1,
    tytul: "Harry Potter i Kamień Filozoficzny",
    autor: "J.K. Rowling",
    dostepna: true,
  },
  {
    id: 2,
    tytul: "Wiedźmin: Ostatnie życzenie",
    autor: "Andrzej Sapkowski",
    dostepna: true,
  },
  {
    id: 3,
    tytul: "Lalka",
    autor: "Bolesław Prus",
    dostepna: false,
  },
  {
    id: 4,
    tytul: "Zbrodnia i kara",
    autor: "Fiodor Dostojewski",
    dostepna: true,
  },
  {
    id: 5,
    tytul: "Mały Książę",
    autor: "Antoine de Saint-Exupéry",
    dostepna: true,
  },
  {
    id: 6,
    tytul: "Pan Tadeusz",
    autor: "Adam Mickiewicz",
    dostepna: false,
  },
  {
    id: 7,
    tytul: "1984",
    autor: "George Orwell",
    dostepna: true,
  },
  {
    id: 8,
    tytul: "Hobbit, czyli tam i z powrotem",
    autor: "J.R.R. Tolkien",
    dostepna: true,
  },
];

export default function KsiazkiPage() {
  const [szukanaFraza, setSzukanaFraza] = useState("");


  const przefiltrowaneKsiazki = ksiazki.filter((ksiazka) => {
    const fraza = szukanaFraza.trim().toLowerCase();

    return (
      ksiazka.tytul.toLowerCase().includes(fraza) ||
      ksiazka.autor.toLowerCase().includes(fraza)
    );
  });

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Nagłówek */}
        <header className="mb-10 text-center">
          <h1 className="mb-3 text-4xl font-bold text-gray-800">
            Biblioteczka
          </h1>

          <p className="text-gray-600">
            Znajdź swoją kolejną ulubioną książkę!
          </p>
        </header>

        {/* Wyszukiwarka */}
        <section className="mb-8">
          <label
            htmlFor="wyszukiwarka"
            className="mb-2 block font-semibold text-gray-700"
          >
            Wyszukaj książkę
          </label>

          <input
            id="wyszukiwarka"
            type="text"
            value={szukanaFraza}
            onChange={(e) => setSzukanaFraza(e.target.value)}
            placeholder="Wpisz tytuł lub autora..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <p className="mt-2 text-sm text-gray-500">
            Możesz wyszukiwać zarówno po tytule, jak i autorze.
          </p>
        </section>

        {/* Liczba wyników */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            Katalog książek
          </h2>

          <span className="text-sm text-gray-500">
            Znaleziono: {przefiltrowaneKsiazki.length}
          </span>
        </div>

        {/* Lista książek */}
        {przefiltrowaneKsiazki.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {przefiltrowaneKsiazki.map((ksiazka) => (
              <article
                key={ksiazka.id}
                className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <h3 className="mb-2 text-lg font-bold text-gray-800">
                    {ksiazka.tytul}
                  </h3>

                  <p className="mb-4 text-gray-600">
                    Autor: {ksiazka.autor}
                  </p>

                  {/* Status dostępności */}
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                      ksiazka.dostepna
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {ksiazka.dostepna
                      ? "Dostępna"
                      : "Niedostępna"}
                  </span>
                </div>

                {/* Link do szczegółów */}
                <Link
                  href={`/ksiazki/${ksiazka.id}`}
                  className="mt-6 block rounded-lg bg-blue-600 px-4 py-2 text-center font-medium text-white transition hover:bg-blue-700"
                >
                  Zobacz szczegóły
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white px-6 py-12 text-center shadow-sm">
            <h3 className="mb-2 text-xl font-semibold text-gray-800">
              Nie znaleziono książek
            </h3>

            <p className="mb-5 text-gray-500">
              Spróbuj wpisać inny tytuł lub nazwisko autora.
            </p>

            <button
              onClick={() => setSzukanaFraza("")}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
            >
              Wyczyść wyszukiwanie
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
