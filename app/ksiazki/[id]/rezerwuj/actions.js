"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function zarezerwujKsiazkeAction(prevState, formData) {
  const ksiazkaId = Number(formData.get("ksiazkaId"));
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!Number.isInteger(ksiazkaId) || ksiazkaId <= 0) {
    return { error: "Nieprawidłowy identyfikator książki." };
  }

  if (!email || !email.includes("@")) {
    return { error: "Podaj poprawny adres e-mail użytkownika z bazy." };
  }

  const uzytkownik = await prisma.uzytkownik.findUnique({
    where: { email },
    select: { id: true },
  });

  if (!uzytkownik) {
    return {
      error: "Nie znaleziono użytkownika o takim e-mailu w bazie.",
    };
  }

  try {
    const wynik = await prisma.$transaction(async (tx) => {
      const aktualizacja = await tx.ksiazka.updateMany({
        where: {
          id: ksiazkaId,
          dostepna: true,
        },
        data: {
          dostepna: false,
        },
      });

      if (aktualizacja.count === 0) {
        return { ok: false, error: "Książka nie istnieje lub jest już niedostępna." };
      }

      await tx.rezerwacja.create({
        data: {
          ksiazkaId,
          uzytkownikId: uzytkownik.id,
        },
      });

      return { ok: true };
    });

    if (!wynik.ok) {
      return { error: wynik.error };
    }
  } catch (err) {
    console.error("Błąd podczas rezerwacji:", err);
    return { error: "Nie udało się zapisać rezerwacji w bazie danych." };
  }

  revalidatePath("/ksiazki");
  revalidatePath(`/ksiazki/${ksiazkaId}`);
  revalidatePath(`/ksiazki/${ksiazkaId}/rezerwuj`);

  redirect(`/ksiazki/${ksiazkaId}/rezerwuj?zarezerwowano=1`);
}