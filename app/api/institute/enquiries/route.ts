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
            include: { institute: true },
        });

        if (!user?.institute) {
            return NextResponse.json({ error: "Institute not found" }, { status: 404 });
        }

        const enquiries = await prisma.instituteEnquiry.findMany({
            where: { instituteId: user.institute.id },
            orderBy: { createdAt: "desc" },
            include: {
                course: {
                    select: { courseName: true },
                },
            },
        });

        return NextResponse.json(enquiries);
    } catch (error) {
        console.error("Fetch enquiries error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { id, status, notes } = body;

        if (!id) {
            return NextResponse.json({ error: "Enquiry ID required" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: { institute: true },
        });

        if (!user?.institute) {
            return NextResponse.json({ error: "Institute not found" }, { status: 404 });
        }

        const updated = await prisma.instituteEnquiry.updateMany({
            where: {
                id,
                instituteId: user.institute.id,
            },
            data: {
                ...(status && { status }),
                ...(notes !== undefined && { notes }),
            },
        });

        return NextResponse.json({ success: true, count: updated.count });
    } catch (error) {
        console.error("Update enquiry error:", error);
        return NextResponse.json({ error: "Failed to update enquiry" }, { status: 500 });
    }
}
