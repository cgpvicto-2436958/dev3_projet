    import "dotenv/config";
    import { PrismaClient } from '../generated/prisma/client';
    import { PrismaMariaDb } from '@prisma/adapter-mariadb';

    const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);

    const prisma = new PrismaClient({ adapter });

    async function main() {
        console.log("Création des données de la BD");

        console.log("suppression des données avant insertion")
        await prisma.type.deleteMany();
        await prisma.etat.deleteMany();
        await prisma.serie.deleteMany();

        // Créer les types
        const anime = await prisma.type.create({
            data: { 
                nom: 'Anime',
            },
        });

        const horreur = await prisma.type.create({
            data: { nom: 'Horreur' },
        });

        const action = await prisma.type.create({
            data: { nom: 'Action' },
        });

        // Créer les états
        const aRegarder = await prisma.etat.create({
            data: 
            {
                nom: 'À regarder',
            },
        });

        const regarde = await prisma.etat.create({
            data: 
            {
                nom: 'Regardé',
            },
        });

        const nonInteresse = await prisma.etat.create({
            data: 
            {
                nom: 'Non intéréssé',
            },
        });

        const enCours = await prisma.etat.create({
            data: 
            {
                nom: 'En cours',
            },
        });

        // créer les séries
        await prisma.serie.createMany({
            data: [
                {
                    nom:"One piece",
                    description: "Série animée sur des pirates avec des pouvoirs surnaturels",
                    typeId: anime.id,
                    etatId: regarde.id,
                },
                {
                    nom:"Walking dead",
                    description: "Série réaliste avec des zombies",
                    typeId: horreur.id,
                    etatId: enCours.id,
                },
                {
                    nom:"Black Clover",
                    description: "Animé sur la magie avec des grimoires",
                    typeId: anime.id,
                    etatId: enCours.id,
                },
                {
                    nom:"Naruto",
                    description: "Animé sur les ninjas avec plusieurs pouvoirs",
                    typeId: anime.id,
                    etatId: aRegarder.id,
                },
                {
                    nom:"Narcos",
                    description: "Série sur les traficants de drogue colombiens",
                    typeId: action.id,
                    etatId: nonInteresse.id,
                },
                

            ]
        })

        console.log('Données de seed insérées avec succès!');
    }

    main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });