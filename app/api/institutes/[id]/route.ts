import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        const id = params.id;
        const institute = await prisma.institute.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        name: true,
                        address: true,
                        phone: true,
                        profilePhoto: true,
                        latitude: true,
                        longitude: true,
                    },
                },
                courses: {
                    orderBy: { createdAt: "desc" },
                },
                faculty: {
                    orderBy: { createdAt: "desc" },
                },
            },
        });

        if (!institute) {
            return NextResponse.json({ error: "Institute not found" }, { status: 404 });
        }

        return NextResponse.json(institute);
    } catch (error) {
        console.error("Fetch institute public error:", error);
        return NextResponse.json({ error: "Failed to fetch institute details" }, { status: 500 });
    }
}
