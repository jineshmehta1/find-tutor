"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Building2, BookOpen, Users, Phone, MessageSquare, MapPin,
    Clock, CheckCircle2, AlertCircle, Plus, Eye, ArrowRight,
    Star, ShieldCheck, Globe, Loader2, Sparkles, Filter, PhoneCall,
    LogOut, ExternalLink, Calendar, Search
} from "lucide-react";
import { toast } from "sonner";

interface Course {
    id: string;
    courseName: string;
    category: string;
    mode: string;
    batchTiming: string | null;
    feeAmount: number | null;
    feePeriod: string | null;
    isAdmissionOpen: boolean;
    _count?: { enquiries: number };
}

interface Enquiry {
    id: string;
    studentName: string;
    parentName: string | null;
    phone: string;
    email: string | null;
    studentClass: string | null;
    locality: string | null;
    message: string | null;
    status: "PENDING" | "CONTACTED" | "CONVERTED" | "REJECTED";
    createdAt: string;
    course?: { courseName: string } | null;
}

interface InstituteData {
    id: string;
    institutionName: string;
    institutionType: string;
    tagline: string | null;
    about: string | null;
    website: string | null;
    contactPersonName: string | null;
    contactPersonDesignation: string | null;
    whatsappNumber: string | null;
    operatingHours: string | null;
    amenities: string | null;
    views: number;
    isApproved: boolean;
    isVerified: boolean;
    courses: Course[];
    enquiries: Enquiry[];
}

export default function InstituteDashboard() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [institute, setInstitute] = useState<InstituteData | null>(null);
    const [user, setUser] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<"enquiries" | "courses" | "profile">("enquiries");

    // Add Course Modal State
    const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
    const [submittingCourse, setSubmittingCourse] = useState(false);
    const [newCourse, setNewCourse] = useState({
        courseName: "",
        category: "Board Exam Prep",
        mode: "Classroom / Offline",
        batchTiming: "Morning / Evening",
        feeAmount: 3000,
        feePeriod: "per month",
        description: "",
    });

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login?callbackUrl=/institute");
        } else if (status === "authenticated") {
            fetchInstituteData();
        }
    }, [status]);

    const fetchInstituteData = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/institute/me");
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to load dashboard");
            setInstitute(data.institute);
            setUser(data.user);
        } catch (err: any) {
            toast.error(err.message || "Failed to fetch institute data");
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCourse = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCourse.courseName.trim()) {
            toast.error("Course name is required");
            return;
        }

        setSubmittingCourse(true);
        try {
            const res = await fetch("/api/institute/courses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newCourse),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to create course");

            toast.success("Course added successfully!");
            setIsCourseModalOpen(false);
            setNewCourse({
                courseName: "",
                category: "Board Exam Prep",
                mode: "Classroom / Offline",
                batchTiming: "Morning / Evening",
                feeAmount: 3000,
                feePeriod: "per month",
                description: "",
            });
            fetchInstituteData();
        } catch (err: any) {
            toast.error(err.message || "Failed to create course");
        } finally {
            setSubmittingCourse(false);
        }
    };

    const handleUpdateEnquiryStatus = async (id: string, newStatus: string) => {
        try {
            const res = await fetch("/api/institute/enquiries", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status: newStatus }),
            });
            if (!res.ok) throw new Error("Failed to update status");
            toast.success(`Enquiry marked as ${newStatus}`);
            fetchInstituteData();
        } catch (err: any) {
            toast.error("Failed to update status");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                    <span className="text-xs font-bold text-slate-500">Loading Institute Portal...</span>
                </div>
            </div>
        );
    }

    if (!institute) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
                <Building2 className="w-12 h-12 text-slate-300 mb-3" />
                <h2 className="text-xl font-black text-slate-800">Institute Profile Not Found</h2>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">
                    Your account is not registered as an institutional partner or requires setup.
                </p>
                <Link
                    href="/signup/institute"
                    className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md"
                >
                    Register Your Institute
                </Link>
            </div>
        );
    }

    const pendingEnquiries = institute.enquiries.filter(e => e.status === "PENDING");
    const contactedEnquiries = institute.enquiries.filter(e => e.status === "CONTACTED");
    const convertedEnquiries = institute.enquiries.filter(e => e.status === "CONVERTED");

    return (
        <div className="min-h-screen bg-slate-50/70 pb-16">
            {/* Top Navigation */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center gap-2">
                            <img src="/image.png" alt="Aacharya" className="w-8 h-8 object-contain" />
                            <span className="font-black text-slate-900 text-base hidden sm:inline">AACHARYA</span>
                        </Link>
                        <div className="h-5 w-px bg-slate-200 hidden sm:block" />
                        <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-extrabold text-[11px] uppercase tracking-wider border border-blue-200/60">
                            Institute Portal
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href={`/institute/${institute.id}`}
                            target="_blank"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all"
                        >
                            <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                            <span className="hidden sm:inline">Public Listing</span>
                        </Link>
                        <button
                            onClick={() => signOut({ callbackUrl: "/" })}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/70 text-xs font-bold transition-all"
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Dashboard Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6">
                
                {/* Institute Banner / Summary Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
                    <div className="space-y-2 max-w-2xl">
                        <div className="flex items-center gap-2.5 flex-wrap">
                            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                                {institute.institutionName}
                            </h1>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                                <span>Verified Partner</span>
                            </span>
                        </div>

                        {institute.tagline && (
                            <p className="text-xs sm:text-sm font-semibold text-slate-500">
                                {institute.tagline}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 pt-1">
                            <span className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                <span>{user?.address || "Vijayawada"}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-slate-400" />
                                <span>{user?.phone}</span>
                            </span>
                            {institute.website && (
                                <a
                                    href={institute.website}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-1 text-blue-600 hover:underline"
                                >
                                    <Globe className="w-3.5 h-3.5" />
                                    <span>Website</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-3 gap-3 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 shrink-0">
                        <div className="bg-blue-50/70 p-3.5 rounded-2xl border border-blue-100 text-center space-y-0.5">
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-wider">Leads</span>
                            <div className="text-xl sm:text-2xl font-black text-blue-950">{institute.enquiries.length}</div>
                        </div>
                        <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-100 text-center space-y-0.5">
                            <span className="text-[10px] font-black text-amber-600 uppercase tracking-wider">Courses</span>
                            <div className="text-xl sm:text-2xl font-black text-amber-950">{institute.courses.length}</div>
                        </div>
                        <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-100 text-center space-y-0.5">
                            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider">Converted</span>
                            <div className="text-xl sm:text-2xl font-black text-emerald-950">{convertedEnquiries.length}</div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                    <button
                        onClick={() => setActiveTab("enquiries")}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                            activeTab === "enquiries"
                                ? "bg-blue-600 text-white shadow-sm"
                                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80"
                        }`}
                    >
                        Student Enquiries &amp; Leads ({institute.enquiries.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("courses")}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                            activeTab === "courses"
                                ? "bg-blue-600 text-white shadow-sm"
                                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80"
                        }`}
                    >
                        Course &amp; Batch Manager ({institute.courses.length})
                    </button>
                </div>

                {/* TAB 1: Enquiries / Leads (Justdial Style) */}
                {activeTab === "enquiries" && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <h2 className="text-base font-black text-slate-900">Student Enquiries (Lead Box)</h2>
                                <p className="text-xs text-slate-500 font-medium">Real-time enquiries submitted by parents and students searching for your courses</p>
                            </div>
                        </div>

                        {institute.enquiries.length === 0 ? (
                            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 space-y-3">
                                <MessageSquare className="w-10 h-10 text-slate-300 mx-auto" />
                                <h3 className="font-black text-slate-800 text-sm">No Enquiries Yet</h3>
                                <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                                    When students or parents express interest in your courses or coaching centre on AACHARYA, their inquiries will appear here with instant call and WhatsApp actions.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {institute.enquiries.map((enq) => {
                                    const statusBadge =
                                        enq.status === "CONVERTED"
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                            : enq.status === "CONTACTED"
                                            ? "bg-blue-50 text-blue-700 border-blue-200"
                                            : "bg-amber-50 text-amber-800 border-amber-200";

                                    return (
                                        <div
                                            key={enq.id}
                                            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3 flex flex-col justify-between"
                                        >
                                            <div className="space-y-2">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <h3 className="text-sm font-black text-slate-900">{enq.studentName}</h3>
                                                        {enq.parentName && (
                                                            <span className="text-[11px] text-slate-400 font-medium block">
                                                                Parent: {enq.parentName}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${statusBadge}`}>
                                                        {enq.status}
                                                    </span>
                                                </div>

                                                {enq.course && (
                                                    <div className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
                                                        Interested in: {enq.course.courseName}
                                                    </div>
                                                )}

                                                {enq.message && (
                                                    <p className="text-xs text-slate-600 font-medium bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                                        "{enq.message}"
                                                    </p>
                                                )}

                                                <div className="text-[11px] text-slate-400 font-medium flex items-center gap-3">
                                                    <span>Class: {enq.studentClass || "N/A"}</span>
                                                    <span>•</span>
                                                    <span>Area: {enq.locality || "Vijayawada"}</span>
                                                </div>
                                            </div>

                                            {/* Action Buttons (Call / WhatsApp / Status) */}
                                            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-2">
                                                    <a
                                                        href={`tel:${enq.phone}`}
                                                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs inline-flex items-center gap-1.5 shadow-xs"
                                                    >
                                                        <PhoneCall className="w-3.5 h-3.5" />
                                                        <span>Call</span>
                                                    </a>
                                                    <a
                                                        href={`https://wa.me/91${enq.phone.replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(enq.studentName)},%20thank%20you%20for%20enquiring%20at%20${encodeURIComponent(institute.institutionName)}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs inline-flex items-center gap-1.5 shadow-xs"
                                                    >
                                                        <MessageSquare className="w-3.5 h-3.5" />
                                                        <span>WhatsApp</span>
                                                    </a>
                                                </div>

                                                <select
                                                    value={enq.status}
                                                    onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                                                    className="px-2 py-1 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-700 bg-white"
                                                >
                                                    <option value="PENDING">Pending</option>
                                                    <option value="CONTACTED">Contacted</option>
                                                    <option value="CONVERTED">Enrolled / Converted</option>
                                                    <option value="REJECTED">Closed / Not interested</option>
                                                </select>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}

                {/* TAB 2: Courses & Batches */}
                {activeTab === "courses" && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <h2 className="text-base font-black text-slate-900">Courses &amp; Batches Offered</h2>
                                <p className="text-xs text-slate-500 font-medium">Add, update, or pause admissions for specific courses</p>
                            </div>
                            <button
                                onClick={() => setIsCourseModalOpen(true)}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl flex items-center gap-1.5 shadow-sm"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Add New Course</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {institute.courses.map((course) => (
                                <div
                                    key={course.id}
                                    className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3 flex flex-col justify-between"
                                >
                                    <div className="space-y-2">
                                        <div className="flex items-start justify-between gap-2">
                                            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                                                {course.category}
                                            </span>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${course.isAdmissionOpen ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                                                {course.isAdmissionOpen ? "Admission Open" : "Batch Full"}
                                            </span>
                                        </div>

                                        <h3 className="text-sm font-black text-slate-900 leading-snug">{course.courseName}</h3>
                                        
                                        <div className="text-xs text-slate-500 space-y-1 font-medium">
                                            {course.batchTiming && <div>Timing: {course.batchTiming}</div>}
                                            <div>Mode: {course.mode}</div>
                                            {course.feeAmount && (
                                                <div className="font-extrabold text-slate-900">
                                                    Fee: ₹{course.feeAmount.toLocaleString()} {course.feePeriod || "/month"}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                                        <span>Enquiries: {course._count?.enquiries || 0}</span>
                                        <span className="text-blue-600 font-bold">Active</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </main>

            {/* Add Course Modal */}
            {isCourseModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-black text-slate-900">Add New Course / Program</h3>
                            <button
                                onClick={() => setIsCourseModalOpen(false)}
                                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
                            >
                                Close
                            </button>
                        </div>

                        <form onSubmit={handleCreateCourse} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-[11px] font-black uppercase text-slate-400">Course / Program Name *</label>
                                <input
                                    type="text"
                                    placeholder="e.g. JEE Main & Advanced Long-Term Batch"
                                    value={newCourse.courseName}
                                    onChange={(e) => setNewCourse({ ...newCourse, courseName: e.target.value })}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase text-slate-400">Category</label>
                                    <input
                                        type="text"
                                        placeholder="Competitive / Board"
                                        value={newCourse.category}
                                        onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase text-slate-400">Batch Timing</label>
                                    <input
                                        type="text"
                                        placeholder="6:00 AM - 8:00 AM"
                                        value={newCourse.batchTiming}
                                        onChange={(e) => setNewCourse({ ...newCourse, batchTiming: e.target.value })}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase text-slate-400">Fee Amount (₹)</label>
                                    <input
                                        type="number"
                                        placeholder="3000"
                                        value={newCourse.feeAmount}
                                        onChange={(e) => setNewCourse({ ...newCourse, feeAmount: Number(e.target.value) })}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[11px] font-black uppercase text-slate-400">Fee Period</label>
                                    <select
                                        value={newCourse.feePeriod}
                                        onChange={(e) => setNewCourse({ ...newCourse, feePeriod: e.target.value })}
                                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                                    >
                                        <option value="per month">per month</option>
                                        <option value="per quarter">per quarter</option>
                                        <option value="per year">per year</option>
                                        <option value="full course">full course</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setIsCourseModalOpen(false)}
                                    className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submittingCourse}
                                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase"
                                >
                                    {submittingCourse ? "Saving..." : "Save Course"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
