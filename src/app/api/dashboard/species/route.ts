import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const speciesData = await prisma.speciesData.findMany();
    const extinctionByRegion = await prisma.extinctionByRegion.findMany();
    return NextResponse.json({
      speciesData,
      extinctionByRegion: extinctionByRegion.map((e) => ({
        region: e.region,
        endangered: e.endangered,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch species data" },
      { status: 500 }
    );
  }
}
