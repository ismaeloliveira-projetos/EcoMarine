"use client";
import dynamic from "next/dynamic";
const Map = dynamic(() => import("@/components/mapleaflet"), { ssr: false });

export default function Home() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-blue-800 mb-4">EcoMarine</h1>
      <p className="mb-4">
        Visualização do plástico nos oceanos e espécies marinhas
      </p>
      <Map />
    </div>
  );
}
