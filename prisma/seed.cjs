const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    if ((await prisma.ksiazka.count()) === 0) {
        await prisma.ksiazka.createMany({
            data: [
                { tytul: 'Harry Potter i Kamień Filozoficzny', autor: 'J.K. Rowling' },
                { tytul: 'Wiedźmin: Ostatnie życzenie', autor: 'Andrzej Sapkowski' },
                { tytul: 'Lalka', autor: 'Bolesław Prus' },
                { tytul: 'Zbrodnia i kara', autor: 'Fiodor Dostojewski' },
                { tytul: 'Mały Książę', autor: 'Antoine de Saint-Exupéry' },
                { tytul: 'Pan Tadeusz', autor: 'Adam Mickiewicz' },
                { tytul: '1984', autor: 'George Orwell' },
                { tytul: 'Hobbit, czyli tam i z powrotem', autor: 'J.R.R. Tolkien' },
            ],
        });
    }
}

main().finally(() => prisma.$disconnect());