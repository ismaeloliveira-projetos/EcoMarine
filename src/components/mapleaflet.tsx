"use client";
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  CircleMarker,
  Popup,
} from "react-leaflet";
import { plasticData } from "@/data/plastic";
import { speciesData } from "@/data/species";
import L from "leaflet";
import Link from "next/link";

const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function MapLeaflet() {
  const [showPlastic, setShowPlastic] = useState(true);
  const [showSpecies, setShowSpecies] = useState(true);

  const getSpeciesColor = (status: string) => {
    if (status === "Vulnerável") return "green";
    if (status === "Em perigo") return "orange";
    return "red";
  };

  return (
    <div className="relative min-h-screen">
      {/* Fundo do oceano */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/imagens/tarta.jpg')" }}
      />
      <div className="fixed inset-0 -z-10 bg-black/30"></div>

      {/* Conteúdo sobreposto */}
      <div className="relative z-10 flex flex-col items-center p-6">
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-6 text-center">
          EcoMarine
        </h1>
        <p className="text-white/90 text-center mb-6 max-w-2xl">
          Explore o impacto do lixo nos oceanos e conheça as espécies marinhas
          em risco.
        </p>

        {/* Botões de filtro e dashboard */}
        <div className="flex justify-center space-x-4 mb-4">
          <button
            onClick={() => setShowPlastic(!showPlastic)}
            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition"
          >
            {showPlastic ? "Ocultar Plástico" : "Mostrar Plástico"}
          </button>
          <button
            onClick={() => setShowSpecies(!showSpecies)}
            className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600 transition"
          >
            {showSpecies ? "Ocultar Espécies" : "Mostrar Espécies"}
          </button>
          <Link
            href="/dashboard"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Ir para Dashboard
          </Link>
        </div>

        {/* Mapa */}
        <div className="w-full max-w-5xl h-[500px] rounded-lg overflow-hidden shadow-lg mb-12">
          <MapContainer
            center={[-20, -40]}
            zoom={3}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            {/* Bolhas de plástico */}
            {showPlastic &&
              plasticData.map((p, idx) => (
                <CircleMarker
                  key={idx}
                  center={[p.lat, p.lng]}
                  radius={Math.sqrt(p.tonnes) * 3}
                  color="#ef4444"
                  fillOpacity={0.5}
                >
                  <Popup>
                    <strong>{p.region}</strong>
                    <br />
                    {p.tonnes} toneladas de plástico
                  </Popup>
                </CircleMarker>
              ))}

            {/* Marcadores de espécies */}
            {showSpecies &&
              speciesData.map((s, idx) => (
                <Marker
                  key={idx}
                  position={[s.lat, s.lng]}
                  icon={L.divIcon({
                    className: "custom-marker",
                    html: `<div style="background:${getSpeciesColor(
                      s.status
                    )};width:18px;height:18px;border-radius:50%;border:2px solid white;"></div>`,
                  })}
                >
                  <Popup>
                    <strong>{s.name}</strong>
                    <br />
                    Status: {s.status}
                  </Popup>
                </Marker>
              ))}
          </MapContainer>
        </div>

        {/* Seção do fórum abaixo do mapa */}
        <div className="w-full max-w-3xl bg-white/90 backdrop-blur-md p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
            Deixe sua mensagem e nos ajude a mudar o mundo
          </h2>
          <p className="text-gray-700 mb-6">
            Conecte-se com biólogos e entusiastas da vida marinha. Compartilhe
            ideias, discuta soluções e participe de ações para proteger nossos
            oceanos.
          </p>
          <Link
            href="/forum"
            className="px-6 py-3 md:px-8 md:py-4 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
          >
            Ir para o Fórum
          </Link>
        </div>
      </div>
    </div>
  );
}
