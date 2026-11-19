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

        const courses = await prisma.instituteCourse.findMany({
            where: { instituteId: user.institute.id },
            orderBy: { createdAt: "desc" },
            include: {
                _count: {
                    select: { enquiries: true },
                },
            },
        });

        return NextResponse.json(courses);
    } catch (error) {
        console.error("Fetch courses error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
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

        const body = await req.json();

        if (!body.courseName || !body.courseName.trim()) {
            return NextResponse.json({ error: "Course name is required" }, { status: 400 });
        }

        const course = await prisma.instituteCourse.create({
            data: {
                instituteId: user.institute.id,
                courseName: body.courseName.trim(),
                category: body.category || "General",
                targetClasses: body.targetClasses ? JSON.stringify(body.targetClasses) : undefined,
                duration: body.duration,
                batchTiming: body.batchTiming,
                mode: body.mode || "Classroom / Offline",
                feeAmount: body.feeAmount ? Number(body.feeAmount) : null,
                feePeriod: body.feePeriod || "per month",
                description: body.description,
                syllabusOverview: body.syllabusOverview,
                seatsAvailable: body.seatsAvailable ? Number(body.seatsAvailable) : null,
                isAdmissionOpen: body.isAdmissionOpen !== false,
            },
        });

        return NextResponse.json({ success: true, course }, { status: 201 });
    } catch (error) {
        console.error("Create course error:", error);
        return NextResponse.json({ error: "Failed to create course" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const courseId = searchParams.get("id");

        if (!courseId) {
            return NextResponse.json({ error: "Course ID required" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: { institute: true },
        });

        if (!user?.institute) {
            return NextResponse.json({ error: "Institute not found" }, { status: 404 });
        }

        await prisma.instituteCourse.deleteMany({
            where: {
                id: courseId,
                instituteId: user.institute.id,
            },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Delete course error:", error);
        return NextResponse.json({ error: "Failed to delete course" }, { status: 500 });
    }
}
