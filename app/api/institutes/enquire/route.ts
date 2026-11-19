import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { instituteId, courseId, studentName, parentName, phone, email, studentClass, locality, message } = body;

        if (!instituteId || !studentName?.trim() || !phone?.trim()) {
            return NextResponse.json({ error: "Missing required fields (Name & Phone)" }, { status: 400 });
        }

        const institute = await prisma.institute.findUnique({
            where: { id: instituteId },
            select: { id: true },
        });

        if (!institute) {
            return NextResponse.json({ error: "Institution not found" }, { status: 404 });
        }

        const enquiry = await prisma.instituteEnquiry.create({
            data: {
                instituteId,
                courseId: courseId || null,
                studentName: studentName.trim(),
                parentName: parentName?.trim() || null,
                phone: phone.trim(),
                email: email?.trim().toLowerCase() || null,
                studentClass: studentClass?.trim() || null,
                locality: locality?.trim() || null,
                message: message?.trim() || null,
                status: "PENDING",
            },
        });

        return NextResponse.json({ success: true, enquiryId: enquiry.id }, { status: 201 });
    } catch (error) {
        console.error("Public institute enquiry error:", error);
        return NextResponse.json({ error: "Failed to submit enquiry" }, { status: 500 });
    }
}
