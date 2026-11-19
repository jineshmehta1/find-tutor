import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { geocodeAddressToCoords } from "@/lib/geoUtils";


// Validation schemas
const baseUserSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone must be at least 10 digits"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    dob: z.string().optional().transform((str) => str ? new Date(str) : new Date("2000-01-01")),
    address: z.string().optional().default("Bhavanipuram, Vijayawada"),
    profilePhoto: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    accountCreator: z.string().optional(),
    gender: z.string().optional(),
    preferredLanguage: z.string().optional().default("English"),
    securityQuestion: z.string().optional(),
    securityAnswer: z.string().optional(),
});

const teacherSchema = baseUserSchema.extend({
    role: z.literal("TEACHER"),
    certifications: z.array(z.object({
        text: z.string().min(1, "Certification name is required"),
        image: z.string().optional(),
    })).optional().default([]),
    education: z.string().optional().default("Bachelor's Degree"),
    experience: z.string().optional().default("1 Year"),
    subjects: z.array(z.string()).min(1, "At least one subject required"),
    teachingMode: z.array(z.string()).optional(),
    expectedFee: z.number().optional(),
    feeType: z.string().optional(),
    classesOrAgeGroup: z.array(z.string()).optional(),
    qualificationLevel: z.string().optional(),
    qualificationName: z.string().optional(),
    achievements: z.string().optional(),
    achievementCertificate: z.string().optional(),
    qualificationCertificate: z.string().optional(),
    identityProof: z.string().optional(),
});

const studentSchema = baseUserSchema.extend({
    role: z.literal("STUDENT"),
    subjects: z.array(z.string()).min(1, "At least one subject of interest required"),
});

const instituteSchema = baseUserSchema.extend({
    role: z.literal("INSTITUTE"),
    institutionName: z.string().min(2, "Institution name is required"),
    institutionType: z.enum([
        "COACHING_CENTRE",
        "ACADEMY",
        "COLLEGE_PREP",
        "PRESCHOOL_DAYCARE",
        "ACTIVITY_STUDIO",
        "TRAINING_INSTITUTE"
    ]).default("COACHING_CENTRE"),
    registrationNumber: z.string().optional(),
    yearEstablished: z.number().optional(),
    tagline: z.string().optional(),
    about: z.string().optional(),
    website: z.string().optional(),
    contactPersonName: z.string().optional(),
    contactPersonDesignation: z.string().optional(),
    alternatePhone: z.string().optional(),
    whatsappNumber: z.string().optional(),
    operatingHours: z.string().optional(),
    amenities: z.array(z.string()).optional(),
    branches: z.array(z.string()).optional(),
    coverPhoto: z.string().optional(),
    photos: z.array(z.string()).optional(),
    brochureUrl: z.string().optional(),
    verificationDocument: z.string().optional(),
    initialCourses: z.array(z.object({
        courseName: z.string().min(1),
        category: z.string().default("General"),
        targetClasses: z.array(z.string()).optional(),
        duration: z.string().optional(),
        batchTiming: z.string().optional(),
        mode: z.string().default("Classroom / Offline"),
        feeAmount: z.number().optional(),
        feePeriod: z.string().optional(),
        description: z.string().optional(),
    })).optional(),
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const role = body.role;

        // Validate based on role
        let validatedData;
        if (role === "TEACHER") {
            validatedData = teacherSchema.parse(body);
        } else if (role === "STUDENT") {
            validatedData = studentSchema.parse(body);
        } else if (role === "INSTITUTE") {
            validatedData = instituteSchema.parse(body);
        } else {
            return NextResponse.json(
                { error: "Invalid role. Must be TEACHER, STUDENT, or INSTITUTE" },
                { status: 400 }
            );
        }

        // Verify Email (Google or OTP or Direct Password)
        const { otp, isGoogleVerified, password } = body;
        
        if (!isGoogleVerified && !password && otp) {
            const verificationRequest = await prisma.verificationRequest.findFirst({
                where: {
                    identifier: validatedData.email,
                    token: otp,
                },
            });

            if (!verificationRequest) {
                return NextResponse.json(
                    { error: "Invalid verification code" },
                    { status: 400 }
                );
            }

            if (verificationRequest.expires < new Date()) {
                return NextResponse.json(
                    { error: "Verification code has expired. Please try again." },
                    { status: 400 }
                );
            }

            // Delete used OTP
            await prisma.verificationRequest.delete({
                where: { id: verificationRequest.id },
            });
        }

        // Normalize input values
        const normalizedEmail = validatedData.email.toLowerCase().trim();
        const normalizedPhone = validatedData.phone.trim();
        const cleanPhoneDigits = normalizedPhone.replace(/\D/g, "");
        const last10PhoneDigits = cleanPhoneDigits.length >= 10 ? cleanPhoneDigits.slice(-10) : cleanPhoneDigits;

        // 1. Check if email is already registered under ANY role
        const existingEmailUser = await prisma.user.findFirst({
            where: {
                email: {
                    equals: normalizedEmail,
                    mode: "insensitive",
                },
            },
        });

        if (existingEmailUser) {
            return NextResponse.json(
                { error: "An account with this email address already exists. Please sign in instead." },
                { status: 400 }
            );
        }

        // 2. Check if phone number is already registered under ANY role
        if (normalizedPhone) {
            const existingPhoneUser = await prisma.user.findFirst({
                where: {
                    OR: [
                        { phone: normalizedPhone },
                        ...(last10PhoneDigits.length >= 7 ? [{ phone: { contains: last10PhoneDigits } }] : []),
                    ],
                },
            });

            if (existingPhoneUser) {
                return NextResponse.json(
                    { error: "An account with this phone number already exists. Please use a different phone number or sign in." },
                    { status: 400 }
                );
            }
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(validatedData.password, 12);

        // Create user with role-specific data
        if (role === "TEACHER") {
            const teacherData = validatedData as z.infer<typeof teacherSchema>;
            
            let finalLat = teacherData.latitude ?? null;
            let finalLng = teacherData.longitude ?? null;

            if (finalLat === null || finalLng === null) {
                const coords = await geocodeAddressToCoords(teacherData.address);
                if (coords) {
                    finalLat = coords.latitude;
                    finalLng = coords.longitude;
                }
            }

            const user = await prisma.user.create({
                data: {
                    name: teacherData.name.trim(),
                    email: normalizedEmail,
                    phone: normalizedPhone,
                    password: hashedPassword,
                    dob: teacherData.dob,
                    address: teacherData.address,
                    profilePhoto: teacherData.profilePhoto,
                    latitude: finalLat,
                    longitude: finalLng,
                    role: "TEACHER",
                    accountCreator: teacherData.accountCreator || "teacher",
                    gender: teacherData.gender,
                    preferredLanguage: teacherData.preferredLanguage,
                    securityQuestion: teacherData.securityQuestion,
                    securityAnswer: teacherData.securityAnswer,
                    teacher: {
                        create: {

                            certifications: JSON.stringify(teacherData.certifications),
                            education: teacherData.education,
                            experience: teacherData.experience,
                            subjects: JSON.stringify(teacherData.subjects),
                            teachingMode: teacherData.teachingMode ? JSON.stringify(teacherData.teachingMode) : undefined,
                            expectedFee: teacherData.expectedFee,
                            feeType: teacherData.feeType,
                            classesOrAgeGroup: teacherData.classesOrAgeGroup ? JSON.stringify(teacherData.classesOrAgeGroup) : undefined,
                            qualificationLevel: teacherData.qualificationLevel,
                            qualificationName: teacherData.qualificationName,
                            achievements: teacherData.achievements,
                            achievementCertificate: teacherData.achievementCertificate,
                            qualificationCertificate: teacherData.qualificationCertificate,
                            identityProof: teacherData.identityProof,
                            isApproved: false,
                        },
                    },
                },
                include: {
                    teacher: true,
                },
            });

            return NextResponse.json({
                message: "Teacher registration successful. Awaiting admin approval.",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    isApproved: false,
                },
            });
        } else if (role === "INSTITUTE") {
            const instData = validatedData as z.infer<typeof instituteSchema>;

            let finalLat = instData.latitude ?? null;
            let finalLng = instData.longitude ?? null;

            if (finalLat === null || finalLng === null) {
                const coords = await geocodeAddressToCoords(instData.address);
                if (coords) {
                    finalLat = coords.latitude;
                    finalLng = coords.longitude;
                }
            }

            const user = await prisma.user.create({
                data: {
                    name: instData.institutionName.trim(),
                    email: normalizedEmail,
                    phone: normalizedPhone,
                    password: hashedPassword,
                    dob: instData.dob,
                    address: instData.address,
                    profilePhoto: instData.profilePhoto,
                    latitude: finalLat,
                    longitude: finalLng,
                    role: "INSTITUTE",
                    accountCreator: instData.accountCreator || "institute",
                    gender: instData.gender,
                    preferredLanguage: instData.preferredLanguage,
                    securityQuestion: instData.securityQuestion,
                    securityAnswer: instData.securityAnswer,
                    institute: {
                        create: {
                            institutionName: instData.institutionName.trim(),
                            institutionType: instData.institutionType,
                            registrationNumber: instData.registrationNumber,
                            yearEstablished: instData.yearEstablished,
                            tagline: instData.tagline,
                            about: instData.about,
                            website: instData.website,
                            contactPersonName: instData.contactPersonName || instData.name,
                            contactPersonDesignation: instData.contactPersonDesignation || "Owner / Director",
                            alternatePhone: instData.alternatePhone,
                            whatsappNumber: instData.whatsappNumber || normalizedPhone,
                            operatingHours: instData.operatingHours,
                            amenities: instData.amenities ? JSON.stringify(instData.amenities) : undefined,
                            branches: instData.branches ? JSON.stringify(instData.branches) : undefined,
                            coverPhoto: instData.coverPhoto,
                            photos: instData.photos ? JSON.stringify(instData.photos) : undefined,
                            brochureUrl: instData.brochureUrl,
                            verificationDocument: instData.verificationDocument,
                            isApproved: true, // Allow instant access or configure pending
                            isVerified: false,
                            courses: instData.initialCourses && instData.initialCourses.length > 0 ? {
                                create: instData.initialCourses.map(c => ({
                                    courseName: c.courseName,
                                    category: c.category,
                                    targetClasses: c.targetClasses ? JSON.stringify(c.targetClasses) : undefined,
                                    duration: c.duration,
                                    batchTiming: c.batchTiming,
                                    mode: c.mode,
                                    feeAmount: c.feeAmount,
                                    feePeriod: c.feePeriod,
                                    description: c.description,
                                }))
                            } : undefined,
                        },
                    },
                },
                include: {
                    institute: true,
                },
            });

            return NextResponse.json({
                message: "Institute registered successfully!",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    isApproved: true,
                },
            });
        } else {
            const studentData = validatedData as z.infer<typeof studentSchema>;
            const user = await prisma.user.create({
                data: {
                    name: studentData.name.trim(),
                    email: normalizedEmail,
                    phone: normalizedPhone,
                    password: hashedPassword,
                    dob: studentData.dob,
                    address: studentData.address,
                    profilePhoto: studentData.profilePhoto,
                    latitude: studentData.latitude,
                    longitude: studentData.longitude,
                    role: "STUDENT",
                    accountCreator: studentData.accountCreator,
                    gender: studentData.gender,
                    preferredLanguage: studentData.preferredLanguage,
                    securityQuestion: studentData.securityQuestion,
                    securityAnswer: studentData.securityAnswer,
                    student: {
                        create: {
                            subjects: JSON.stringify(studentData.subjects),
                        },
                    },
                },
                include: {
                    student: true,
                },
            });

            return NextResponse.json({
                message: "Student registration successful!",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            });
        }
    } catch (error) {
        console.error("Signup error:", error);

        if (error instanceof z.ZodError) {
            console.error("Zod Validation Error Details:", JSON.stringify(error.errors, null, 2));
            return NextResponse.json(
                { error: "Validation failed", details: error.errors },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { error: "Registration failed. Please try again." },
            { status: 500 }
        );
    }
}
