import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Seed PlasticData
  await prisma.plasticData.createMany({
    data: [
      { region: "Atlântico Sul", lat: -25, lng: -35, tonnes: 12 },
      { region: "Pacífico Norte", lat: 30, lng: -150, tonnes: 24 },
      { region: "Índico Ocidental", lat: -10, lng: 60, tonnes: 18 },
    ],
  });

  // Seed SpeciesData
  await prisma.speciesData.createMany({
    data: [
      { name: "Tartaruga-verde", lat: -23, lng: -45, status: "Vulnerável" },
      { name: "Golfinho", lat: -22, lng: -43, status: "Em perigo" },
      {
        name: "Tubarão-martelo",
        lat: -20,
        lng: -40,
        status: "Criticamente em perigo",
      },
    ],
  });

  // Seed ExtinctionByRegion
  await prisma.extinctionByRegion.createMany({
    data: [
      { region: "Atlântico Sul", endangered: 5 },
      { region: "Pacífico Norte", endangered: 8 },
      { region: "Índico Ocidental", endangered: 6 },
    ],
  });

  console.log("Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
