import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const plasticData = await prisma.plasticData.findMany();
    const plasticByRegion = plasticData.map((p) => ({
      name: p.region,
      tonnes: p.tonnes,
    }));
    return NextResponse.json(plasticByRegion);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch plastic data" },
      { status: 500 }
    );
  }
}
