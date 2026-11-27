"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Building2, MapPin, Phone, Mail, Lock, Eye, EyeOff,
    CheckCircle2, ArrowRight, ArrowLeft, Loader2, Sparkles,
    BookOpen, Users, Clock, Globe, ShieldCheck, Award, Layers, Upload, ImageIcon
} from "lucide-react";
import { toast } from "sonner";
import MapLocationPicker from "@/components/ui/DynamicMapPicker";
import StructuredAddressForm, { type StructuredAddressData } from "@/components/ui/DynamicStructuredAddressForm";

const CLOUDINARY_CLOUD_NAME = "dx2o9yq2t";
const CLOUDINARY_UPLOAD_PRESET = "gallery";

const INSTITUTE_TYPES = [
    { value: "COACHING_CENTRE", label: "Coaching Centre / Tuition Institute" },
    { value: "ACADEMY", label: "Academy (Chess / Sports / Robotics / Arts)" },
    { value: "COLLEGE_PREP", label: "Test Prep & Competitive (JEE / NEET / UPSC)" },
    { value: "PRESCHOOL_DAYCARE", label: "Preschool & Day Care" },
    { value: "ACTIVITY_STUDIO", label: "Activity Studio (Dance / Music / Yoga)" },
    { value: "TRAINING_INSTITUTE", label: "Skill & Professional Training Institute" },
];

const POPULAR_AMENITIES = [
    "Air Conditioned Classrooms",
    "Comprehensive Study Material",
    "Weekly Mock Tests & Quizzes",
    "Parent Mobile App / Portal",
    "High-Speed Wi-Fi",
    "Digital Smart Boards",
    "Library & Reading Room",
    "Transport Facility",
    "Free Demo Class",
    "CCTV Surveillance",
    "Flexible Morning/Evening Batches",
    "1-on-1 Doubt Clarification",
];

export default function InstituteSignupPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [uploadingCover, setUploadingCover] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        // Step 1: Basic Business Profile
        institutionName: "",
        institutionType: "COACHING_CENTRE",
        tagline: "",
        yearEstablished: new Date().getFullYear() - 5,
        registrationNumber: "",
        website: "",
        about: "",
        profilePhoto: "",
        coverPhoto: "",
        
        // Contact details
        name: "", // Director / Owner name (User.name)
        contactPersonDesignation: "Director / Center Head",
        email: "",
        phone: "",
        alternatePhone: "",
        whatsappNumber: "",
        password: "",

        // Step 2: Location
        address: "Bhavanipuram, Vijayawada",
        latitude: 16.5173,
        longitude: 80.6095,

        // Step 3: Offerings & Amenities
        operatingHours: "Monday - Saturday: 8:00 AM - 8:00 PM",
        amenities: ["Air Conditioned Classrooms", "Comprehensive Study Material", "Weekly Mock Tests & Quizzes", "Free Demo Class"],
        initialCourses: [
            {
                courseName: "",
                category: "Board Exam Preparation",
                mode: "Classroom / Offline",
                batchTiming: "Evening 5:00 PM - 7:00 PM",
                feeAmount: 2500,
                feePeriod: "per month",
                duration: "Full Academic Year",
            }
        ]
    });

    const toggleAmenity = (amenity: string) => {
        setFormData(prev => ({
            ...prev,
            amenities: prev.amenities.includes(amenity)
                ? prev.amenities.filter(a => a !== amenity)
                : [...prev.amenities, amenity]
        }));
    };

    const addCourseRow = () => {
        setFormData(prev => ({
            ...prev,
            initialCourses: [
                ...prev.initialCourses,
                {
                    courseName: "",
                    category: "General",
                    mode: "Classroom / Offline",
                    batchTiming: "Flexible",
                    feeAmount: 2000,
                    feePeriod: "per month",
                    duration: "6 Months",
                }
            ]
        }));
    };

    const removeCourseRow = (index: number) => {
        setFormData(prev => ({
            ...prev,
            initialCourses: prev.initialCourses.filter((_, i) => i !== index)
        }));
    };

    const updateCourseRow = (index: number, field: string, val: any) => {
        setFormData(prev => {
            const next = [...prev.initialCourses];
            next[index] = { ...next[index], [field]: val };
            return { ...prev, initialCourses: next };
        });
    };

    const handleNext = () => {
        if (step === 1) {
            if (!formData.institutionName.trim()) {
                toast.error("Please enter your Institution / Coaching Centre Name");
                return;
            }
            if (!formData.email.trim() || !formData.email.includes("@")) {
                toast.error("Please enter a valid official email address");
                return;
            }
            if (!formData.phone.trim() || formData.phone.length < 10) {
                toast.error("Please enter a valid 10-digit mobile number");
                return;
            }
            if (!formData.password || formData.password.length < 6) {
                toast.error("Password must be at least 6 characters");
                return;
            }
            setStep(2);
        } else if (step === 2) {
            if (!formData.address.trim()) {
                toast.error("Please specify your institute's street address");
                return;
            }
            setStep(3);
        }
    };

    const handleImageUpload = async (file: File, target: "profilePhoto" | "coverPhoto") => {
        if (!file.type.startsWith("image/")) {
            toast.error("Please select an image file");
            return;
        }
        if (target === "profilePhoto") setUploadingLogo(true);
        else setUploadingCover(true);

        try {
            const form = new FormData();
            form.append("file", file);
            form.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
            form.append("folder", "institutes");
            const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
                method: "POST",
                body: form,
            });
            if (!res.ok) throw new Error("Upload failed");
            const data = await res.json();
            setFormData(prev => ({ ...prev, [target]: data.secure_url }));
            toast.success(target === "profilePhoto" ? "Institute logo uploaded!" : "Cover image uploaded!");
        } catch {
            toast.error("Image upload failed. Please try again.");
        } finally {
            if (target === "profilePhoto") setUploadingLogo(false);
            else setUploadingCover(false);
        }
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const validCourses = formData.initialCourses.filter(c => c.courseName.trim().length > 0);

            const payload = {
                role: "INSTITUTE",
                name: formData.name.trim() || formData.institutionName.trim(),
                institutionName: formData.institutionName.trim(),
                institutionType: formData.institutionType,
                tagline: formData.tagline.trim(),
                yearEstablished: Number(formData.yearEstablished) || undefined,
                registrationNumber: formData.registrationNumber.trim() || undefined,
                website: formData.website.trim() || undefined,
                about: formData.about.trim() || undefined,
                profilePhoto: formData.profilePhoto || undefined,
                coverPhoto: formData.coverPhoto || undefined,
                contactPersonName: formData.name.trim() || formData.institutionName.trim(),
                contactPersonDesignation: formData.contactPersonDesignation,
                email: formData.email.trim().toLowerCase(),
                phone: formData.phone.trim(),
                alternatePhone: formData.alternatePhone.trim() || undefined,
                whatsappNumber: formData.whatsappNumber.trim() || formData.phone.trim(),
                password: formData.password,
                address: formData.address,
                latitude: formData.latitude,
                longitude: formData.longitude,
                operatingHours: formData.operatingHours,
                amenities: formData.amenities,
                initialCourses: validCourses.length > 0 ? validCourses : undefined,
            };

            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || "Registration failed. Please try again.");
            }

            toast.success("Institution registered successfully! Redirecting to login...");
            setTimeout(() => {
                router.push(`/login?email=${encodeURIComponent(formData.email)}`);
            }, 1200);

        } catch (err: any) {
            toast.error(err.message || "Failed to register institute");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a1829] text-white flex flex-col justify-between p-4 sm:p-6 font-sans relative overflow-hidden">
            {/* Ambient background glows */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Top Bar */}
            <div className="max-w-4xl w-full mx-auto flex items-center justify-between py-2 relative z-10">
                <Link href="/" className="flex items-center gap-3">
                    <div className="bg-white p-1.5 rounded-xl shadow-md">
                        <img src="/image.png" alt="Aacharya" className="h-7 w-auto object-contain" />
                    </div>
                    <div>
                        <span className="font-black text-lg tracking-tight text-white block leading-none">AACHARYA</span>
                        <span className="text-[9px] font-extrabold text-amber-200 uppercase tracking-widest mt-0.5 block">Institutional Partner Portal</span>
                    </div>
                </Link>

                <Link
                    href="/signup"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-all text-white border border-white/15"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                </Link>
            </div>

            {/* Main Form Container */}
            <div className="flex-1 flex items-center justify-center relative z-10 py-6 sm:py-10">
                <div className="bg-white rounded-3xl p-6 sm:p-10 text-slate-900 shadow-2xl w-full max-w-3xl border border-slate-100">
                    
                    {/* Header */}
                    <div className="text-center space-y-2 mb-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-black uppercase tracking-wider">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>Justdial-Style Institution Listing</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                            List Your Coaching Centre or Academy
                        </h1>
                        <p className="text-slate-500 text-xs sm:text-sm font-medium max-w-lg mx-auto">
                            Showcase courses, batches, and faculties to parents looking for classroom learning in your area.
                        </p>
                    </div>

                    {/* Stepper */}
                    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
                        {[
                            { num: 1, label: "Business Details" },
                            { num: 2, label: "Location & Branches" },
                            { num: 3, label: "Courses & Amenities" },
                        ].map((s) => (
                            <div key={s.num} className="flex items-center gap-2">
                                <div
                                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                                        step >= s.num
                                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                                            : "bg-slate-100 text-slate-400"
                                    }`}
                                >
                                    {step > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                                </div>
                                <span className={`text-xs font-bold hidden sm:inline ${step >= s.num ? "text-slate-900" : "text-slate-400"}`}>
                                    {s.label}
                                </span>
                                {s.num < 3 && <div className="w-6 sm:w-10 h-0.5 bg-slate-200" />}
                            </div>
                        ))}
                    </div>

                    {/* Step 1: Business Details */}
                    {step === 1 && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Institution / Coaching Name *</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Master JEE Academy / Saraswati Tuition Centre"
                                        value={formData.institutionName}
                                        onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Institution Category *</label>
                                    <select
                                        value={formData.institutionType}
                                        onChange={(e) => setFormData({ ...formData, institutionType: e.target.value })}
                                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    >
                                        {INSTITUTE_TYPES.map((t) => (
                                            <option key={t.value} value={t.value}>{t.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Tagline / Motto</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Excellence in CBSE & Competitive Foundation"
                                        value={formData.tagline}
                                        onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Year Established</label>
                                    <input
                                        type="number"
                                        placeholder="2018"
                                        value={formData.yearEstablished}
                                        onChange={(e) => setFormData({ ...formData, yearEstablished: Number(e.target.value) })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Contact Person Name *</label>
                                    <input
                                        type="text"
                                        placeholder="Director / Principal / Center Head"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Designation</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Founder & Managing Director"
                                        value={formData.contactPersonDesignation}
                                        onChange={(e) => setFormData({ ...formData, contactPersonDesignation: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Official Email * (Used for Login)</label>
                                    <div className="relative">
                                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                                        <input
                                            type="email"
                                            placeholder="academy@gmail.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Mobile Phone * (For Leads)</label>
                                    <div className="relative">
                                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                                        <input
                                            type="tel"
                                            placeholder="9876543210"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">WhatsApp Enquiry Number</label>
                                    <input
                                        type="tel"
                                        placeholder="Same as mobile or different"
                                        value={formData.whatsappNumber}
                                        onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Account Password *</label>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Minimum 6 characters"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Website URL (Optional)</label>
                                    <div className="relative">
                                        <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                                        <input
                                            type="url"
                                            placeholder="https://yourinstitute.com"
                                            value={formData.website}
                                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Registration Number (Optional)</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. REG-2024-XXXX"
                                        value={formData.registrationNumber}
                                        onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Institute Logo (Optional)</label>
                                    <label className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-100 cursor-pointer transition-all">
                                        <span className="text-xs font-bold text-slate-600 flex items-center gap-2 truncate">
                                            {uploadingLogo ? <Loader2 className="w-4 h-4 animate-spin text-blue-600" /> : <Upload className="w-4 h-4 text-blue-600" />}
                                            {formData.profilePhoto ? "Logo Uploaded ✓" : uploadingLogo ? "Uploading..." : "Upload Logo Image"}
                                        </span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                const f = e.target.files?.[0];
                                                if (f) handleImageUpload(f, "profilePhoto");
                                            }}
                                        />
                                    </label>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Cover Banner Image (Optional)</label>
                                    <label className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-100 cursor-pointer transition-all">
                                        <span className="text-xs font-bold text-slate-600 flex items-center gap-2 truncate">
                                            {uploadingCover ? <Loader2 className="w-4 h-4 animate-spin text-blue-600" /> : <ImageIcon className="w-4 h-4 text-blue-600" />}
                                            {formData.coverPhoto ? "Cover Uploaded ✓" : uploadingCover ? "Uploading..." : "Upload Cover Image"}
                                        </span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                const f = e.target.files?.[0];
                                                if (f) handleImageUpload(f, "coverPhoto");
                                            }}
                                        />
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">About the Institution / History</label>
                                <textarea
                                    rows={3}
                                    placeholder="Brief background about your coaching centre, teaching methodologies, batch sizes, faculty strengths..."
                                    value={formData.about}
                                    onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 2: Location & Map */}
                    {step === 2 && (
                        <div className="space-y-5">
                            <div className="space-y-1">
                                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Centre Address &amp; Landmarks</label>
                                <StructuredAddressForm
                                    initialAddress={formData.address}
                                    initialLat={formData.latitude}
                                    initialLng={formData.longitude}
                                    accentColor="blue"
                                    onAddressChange={(data: StructuredAddressData) => {
                                        setFormData(prev => ({
                                            ...prev,
                                            address: data.fullAddress || prev.address,
                                            latitude: data.latitude ?? prev.latitude,
                                            longitude: data.longitude ?? prev.longitude,
                                        }));
                                    }}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Pinpoint Map Location (For Distance Matching)</label>
                                <MapLocationPicker
                                    initialAddress={formData.address}
                                    onLocationSelect={(loc) => {
                                        setFormData(prev => ({
                                            ...prev,
                                            address: loc.address || prev.address,
                                            latitude: loc.latitude || prev.latitude,
                                            longitude: loc.longitude || prev.longitude,
                                        }));
                                    }}
                                    height="220px"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Operating Timings / Hours</label>
                                <div className="relative">
                                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                                    <input
                                        type="text"
                                        placeholder="e.g. Mon-Sat: 7:00 AM - 8:30 PM | Sun: 9:00 AM - 1:00 PM"
                                        value={formData.operatingHours}
                                        onChange={(e) => setFormData({ ...formData, operatingHours: e.target.value })}
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-600 bg-slate-50/50"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Courses & Amenities */}
                    {step === 3 && (
                        <div className="space-y-6">
                            {/* Amenities */}
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Key Facilities &amp; Amenities (Click to select)</label>
                                <div className="flex flex-wrap gap-2">
                                    {POPULAR_AMENITIES.map((amenity) => {
                                        const isSelected = formData.amenities.includes(amenity);
                                        return (
                                            <button
                                                key={amenity}
                                                type="button"
                                                onClick={() => toggleAmenity(amenity)}
                                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                                                    isSelected
                                                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                                                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                                                }`}
                                            >
                                                {isSelected ? "✓ " : "+ "}{amenity}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Initial Courses */}
                            <div className="space-y-3 pt-2 border-t border-slate-100">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <h3 className="text-sm font-black text-slate-900">Add Sample Courses / Programs</h3>
                                        <p className="text-[11px] text-slate-400 font-medium">You can add more and edit from your dashboard anytime</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addCourseRow}
                                        className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100 hover:bg-blue-100 transition-all"
                                    >
                                        + Add Course
                                    </button>
                                </div>

                                {formData.initialCourses.map((c, i) => (
                                    <div key={i} className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-black text-slate-700">Course #{i + 1}</span>
                                            {formData.initialCourses.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeCourseRow(i)}
                                                    className="text-rose-500 hover:text-rose-700 text-xs font-bold"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <input
                                                type="text"
                                                placeholder="Course Name (e.g. Class 10 CBSE Math & Science)"
                                                value={c.courseName}
                                                onChange={(e) => updateCourseRow(i, "courseName", e.target.value)}
                                                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Batch Timing (e.g. 5:30 PM - 7:30 PM)"
                                                value={c.batchTiming}
                                                onChange={(e) => updateCourseRow(i, "batchTiming", e.target.value)}
                                                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <input
                                                type="number"
                                                placeholder="Fee Amount (e.g. 3000)"
                                                value={c.feeAmount || ""}
                                                onChange={(e) => updateCourseRow(i, "feeAmount", Number(e.target.value))}
                                                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                                            />
                                            <select
                                                value={c.feePeriod}
                                                onChange={(e) => updateCourseRow(i, "feePeriod", e.target.value)}
                                                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                                            >
                                                <option value="per month">per month</option>
                                                <option value="per term">per term / quarter</option>
                                                <option value="full course">full course</option>
                                                <option value="per year">per year</option>
                                            </select>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step Action Buttons */}
                    <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6">
                        {step > 1 ? (
                            <button
                                type="button"
                                onClick={() => setStep(step - 1)}
                                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-all"
                            >
                                Back
                            </button>
                        ) : (
                            <div />
                        )}

                        {step < 3 ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-md shadow-blue-500/20"
                            >
                                <span>Continue</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={loading}
                                className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-blue-500/30"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Listing Institute...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Complete Registration</span>
                                        <Sparkles className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        )}
                    </div>

                    {/* Footer note */}
                    <div className="text-center pt-4 border-t border-slate-100 mt-6">
                        <p className="text-slate-400 text-[11px] font-medium">
                            Already registered as an Institute or Academy?{" "}
                            <Link href="/login" className="text-blue-600 font-black hover:underline">
                                Sign In here
                            </Link>
                        </p>
                    </div>

                </div>
            </div>

            {/* Bottom Footer */}
            <div className="text-center py-3 text-slate-400 text-[11px] font-medium relative z-10 border-t border-white/10 max-w-4xl w-full mx-auto">
                © {new Date().getFullYear()} AACHARYA Platform. Institutional &amp; Business Services.
            </div>
        </div>
    );
}
