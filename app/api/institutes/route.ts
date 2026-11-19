import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const type = searchParams.get("type");
        const area = searchParams.get("area");
        const query = searchParams.get("q");

        const where: any = {
            isApproved: true,
        };

        if (type) {
            where.institutionType = type;
        }

        if (query) {
            where.OR = [
                { institutionName: { contains: query, mode: "insensitive" } },
                { about: { contains: query, mode: "insensitive" } },
                { tagline: { contains: query, mode: "insensitive" } },
            ];
        }

        const institutes = await prisma.institute.findMany({
            where,
            include: {
                user: {
                    select: {
                        address: true,
                        latitude: true,
                        longitude: true,
                        profilePhoto: true,
                    },
                },
                courses: {
                    where: { isAdmissionOpen: true },
                    select: {
                        id: true,
                        courseName: true,
                        category: true,
                        feeAmount: true,
                        feePeriod: true,
                        mode: true,
                        batchTiming: true,
                    },
                },
                _count: {
                    select: { courses: true, faculty: true },
                },
            },
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json(institutes);
    } catch (error) {
        console.error("Fetch institutes error:", error);
        return NextResponse.json({ error: "Failed to fetch institutes" }, { status: 500 });
    }
}
