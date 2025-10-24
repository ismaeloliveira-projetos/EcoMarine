export const plasticData = [
  { region: "Atlântico Sul", lat: -25, lng: -35, tonnes: 12 },
  { region: "Pacífico Norte", lat: 30, lng: -150, tonnes: 24 },
  { region: "Índico Ocidental", lat: -10, lng: 60, tonnes: 18 },
];

// para gráfico
export const plasticByRegion = plasticData.map((p) => ({
  name: p.region,
  tonnes: p.tonnes,
}));
