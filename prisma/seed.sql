INSERT INTO PlasticData (region, lat, lng, tonnes) VALUES
('Atlântico Sul', -25, -35, 12),
('Pacífico Norte', 30, -150, 24),
('Índico Ocidental', -10, 60, 18);

INSERT INTO SpeciesData (name, lat, lng, status) VALUES
('Tartaruga-verde', -23, -45, 'Vulnerável'),
('Golfinho', -22, -43, 'Em perigo'),
('Tubarão-martelo', -20, -40, 'Criticamente em perigo');

INSERT INTO ExtinctionByRegion (region, endangered) VALUES
('Atlântico Sul', 5),
('Pacífico Norte', 8),
('Índico Ocidental', 6);
