import { NextResponse } from 'next/server';

// Dane testowe (do czasu podłączenia bazy przez Osobę D)
export const ksiazkiMock = [
    { id: 1, tytul: "Wiedźmin: Ostatnie życzenie", autor: "Andrzej Sapkowski", dostepna: true },
    { id: 2, tytul: "Lalka", autor: "Bolesław Prus", dostepna: false },
    { id: 3, tytul: "Solaris", autor: "Stanisław Lem", dostepna: true },
];

export async function GET() {
    return NextResponse.json(ksiazkiMock);
}