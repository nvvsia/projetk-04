-- CreateTable
CREATE TABLE "Uzytkownik" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "haslo" TEXT NOT NULL,

    CONSTRAINT "Uzytkownik_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ksiazka" (
    "id" SERIAL NOT NULL,
    "tytul" TEXT NOT NULL,
    "autor" TEXT NOT NULL,
    "dostepna" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Ksiazka_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Rezerwacja" (
    "id" SERIAL NOT NULL,
    "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ksiazkaId" INTEGER NOT NULL,
    "uzytkownikId" INTEGER NOT NULL,

    CONSTRAINT "Rezerwacja_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Uzytkownik_email_key" ON "Uzytkownik"("email");

-- AddForeignKey
ALTER TABLE "Rezerwacja" ADD CONSTRAINT "Rezerwacja_ksiazkaId_fkey" FOREIGN KEY ("ksiazkaId") REFERENCES "Ksiazka"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rezerwacja" ADD CONSTRAINT "Rezerwacja_uzytkownikId_fkey" FOREIGN KEY ("uzytkownikId") REFERENCES "Uzytkownik"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
