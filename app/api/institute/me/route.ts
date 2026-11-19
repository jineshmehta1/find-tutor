import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: {
                institute: {
                    include: {
                        courses: {
                            orderBy: { createdAt: "desc" },
                        },
                        faculty: {
                            orderBy: { createdAt: "desc" },
                        },
                        enquiries: {
                            orderBy: { createdAt: "desc" },
                            include: {
                                course: {
                                    select: { courseName: true },
                                },
                            },
                        },
                    },
                },
            },
        });

        if (!user || user.role !== "INSTITUTE" || !user.institute) {
            return NextResponse.json({ error: "Institute account not found" }, { status: 404 });
        }

        return NextResponse.json({
            institute: user.institute,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                profilePhoto: user.profilePhoto,
            },
        });
    } catch (error) {
        console.error("Fetch institute error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: { institute: true },
        });

        if (!user || !user.institute) {
            return NextResponse.json({ error: "Institute not found" }, { status: 404 });
        }

        const updated = await prisma.institute.update({
            where: { id: user.institute.id },
            data: {
                institutionName: body.institutionName ?? user.institute.institutionName,
                tagline: body.tagline ?? user.institute.tagline,
                about: body.about ?? user.institute.about,
                website: body.website ?? user.institute.website,
                contactPersonName: body.contactPersonName ?? user.institute.contactPersonName,
                contactPersonDesignation: body.contactPersonDesignation ?? user.institute.contactPersonDesignation,
                alternatePhone: body.alternatePhone ?? user.institute.alternatePhone,
                whatsappNumber: body.whatsappNumber ?? user.institute.whatsappNumber,
                operatingHours: body.operatingHours ?? user.institute.operatingHours,
                amenities: Array.isArray(body.amenities) ? JSON.stringify(body.amenities) : body.amenities,
                branches: Array.isArray(body.branches) ? JSON.stringify(body.branches) : body.branches,
                coverPhoto: body.coverPhoto ?? user.institute.coverPhoto,
                photos: Array.isArray(body.photos) ? JSON.stringify(body.photos) : body.photos,
            },
        });

        // Also update user profile if name/address changed
        if (body.address) {
            await prisma.user.update({
                where: { id: user.id },
                data: {
                    address: body.address,
                    latitude: body.latitude ?? user.latitude,
                    longitude: body.longitude ?? user.longitude,
                },
            });
        }

        return NextResponse.json({ success: true, institute: updated });
    } catch (error) {
        console.error("Update institute error:", error);
        return NextResponse.json({ error: "Failed to update institute details" }, { status: 500 });
    }
}
