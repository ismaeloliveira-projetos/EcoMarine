"use client";

import { useState, useEffect } from "react";
import ImpactCard from "@/components/impactcard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface PlasticData {
  name: string;
  tonnes: number;
}

interface SpeciesData {
  speciesData: Array<{
    id: number;
    name: string;
    lat: number;
    lng: number;
    status: string;
  }>;
  extinctionByRegion: Array<{
    region: string;
    endangered: number;
  }>;
}

export default function Dashboard() {
  const [plasticByRegion, setPlasticByRegion] = useState<PlasticData[]>([]);
  const [speciesData, setSpeciesData] = useState<SpeciesData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [plasticRes, speciesRes] = await Promise.all([
        fetch("/api/dashboard/plastic"),
        fetch("/api/dashboard/species"),
      ]);

      const plasticData = await plasticRes.json();
      const speciesData = await speciesRes.json();

      setPlasticByRegion(plasticData);
      setSpeciesData(speciesData);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="relative min-h-screen p-6">
        <div className="fixed inset-0 -z-10 bg-black/30"></div>
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <p className="text-white text-xl">Carregando dados do dashboard...</p>
        </div>
      </div>
    );
  }

  const totalPlastic = Array.isArray(plasticByRegion)
    ? plasticByRegion.reduce((sum, p) => sum + p.tonnes, 0)
    : 0;
  const endangeredSpecies =
    speciesData?.speciesData?.filter((s) => s.status !== "Vulnerável").length ||
    0;

  return (
    <div className="relative min-h-screen p-6">
      {/* Imagem de fundo */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/imagens/lixomarinho.jpg')" }}
      />
      {/* Overlay para contraste */}
      <div className="fixed inset-0 -z-10 bg-black/30"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6 drop-shadow-lg">
          EcoMarine Dashboard
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <ImpactCard
            title="Total de plástico"
            value={`${totalPlastic} t`}
            description="Somatório de regiões mais afetadas"
            color="bg-red-50 text-red-700"
          />
          <ImpactCard
            title="Espécies em perigo"
            value={endangeredSpecies.toString()}
            description="Número de espécies criticamente ameaçadas ou em perigo"
            color="bg-orange-50 text-orange-700"
          />
          <ImpactCard
            title="Regiões monitoradas"
            value={plasticByRegion.length.toString()}
            description="Regiões do mapa com dados de plástico"
            color="bg-blue-50 text-blue-700"
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Lixo por região */}
          <div className="bg-white/90 p-4 rounded shadow">
            <h2 className="font-semibold text-gray-800 mb-4">
              Lixo estimado por região (toneladas)
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={plasticByRegion}
                margin={{ top: 20, right: 20, left: -10, bottom: 5 }}
              >
                <XAxis dataKey="name" stroke="#374151" />
                <YAxis stroke="#374151" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#f9fafb", borderRadius: 6 }}
                  formatter={(value: number) => [`${value} t`, "Plástico"]}
                />
                <Bar dataKey="tonnes" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Espécies em perigo por região */}
          <div className="bg-white/90 p-4 rounded shadow">
            <h2 className="font-semibold text-gray-800 mb-4">
              Espécies em perigo por região
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={speciesData?.extinctionByRegion || []}
                margin={{ top: 20, right: 20, left: -10, bottom: 5 }}
              >
                <XAxis dataKey="region" stroke="#374151" />
                <YAxis stroke="#374151" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#f9fafb", borderRadius: 6 }}
                  formatter={(value: number) => [
                    `${value} espécies`,
                    "Em perigo",
                  ]}
                />
                <Bar
                  dataKey="endangered"
                  fill="#f97316"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <p className="text-white/90 mt-6 drop-shadow">
          O dashboard mostra as áreas mais afetadas pelo lixo e a extinção da
          vida marinha. Os gráficos ajudam a visualizar rapidamente regiões
          críticas.
        </p>
      </div>
    </div>
  );
}
