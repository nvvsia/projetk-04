"use client";

import { useActionState } from "react";
import { zarezerwujKsiazkeAction } from "./actions";

const initialState = { error: null };

export function ReserveForm({ ksiazkaId }) {
  const [state, formAction, isPending] = useActionState(
    zarezerwujKsiazkeAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="ksiazkaId" value={ksiazkaId} />

      <div>
        <label
          htmlFor="email"
          className="mb-1 block text-sm font-semibold text-gray-700"
        >
          E-mail użytkownika
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="np. jan@example.com"
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Rezerwowanie..." : "Zarezerwuj książkę"}
      </button>
    </form>
  );
}