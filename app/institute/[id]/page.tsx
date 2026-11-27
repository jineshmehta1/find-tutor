"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    Building2, MapPin, Phone, MessageSquare, Globe, Clock,
    ShieldCheck, Star, CheckCircle2, ChevronRight, Award,
    BookOpen, Users, ArrowRight, Loader2, Send, Check
} from "lucide-react";
import { toast } from "sonner";

export default function InstitutePublicPage({ params }: { params: { id: string } }) {
    const [institute, setInstitute] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedCourse, setSelectedCourse] = useState<string>("");

    // Enquiry Form State (Justdial style)
    const [enquiry, setEnquiry] = useState({
        studentName: "",
        parentName: "",
        phone: "",
        studentClass: "Class 10",
        message: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        fetch(`/api/institutes/${params.id}`)
            .then(res => res.json())
            .then(data => {
                if (!data.error) setInstitute(data);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [params.id]);

    const handleEnquirySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!enquiry.studentName.trim() || !enquiry.phone.trim()) {
            toast.error("Please provide your name and phone number");
            return;
        }

        setSubmitting(true);
        try {
            const res = await fetch("/api/institutes/enquire", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    instituteId: params.id,
                    courseId: selectedCourse || null,
                    ...enquiry,
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to submit enquiry");
            setSubmitted(true);
            toast.success("Enquiry sent! The institute will call you back shortly.");
        } catch (err: any) {
            toast.error(err.message || "Failed to submit enquiry");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
        );
    }

    if (!institute) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center font-sans">
                <Building2 className="w-12 h-12 text-slate-300 mb-3" />
                <h2 className="text-xl font-black text-slate-800">Institution Not Found</h2>
                <Link href="/find-tutor-nearby" className="mt-4 text-xs font-bold text-blue-600 underline">
                    Browse Other Tutors &amp; Institutes
                </Link>
            </div>
        );
    }

    let amenitiesList: string[] = [];
    if (institute.amenities) {
        try {
            const parsed = JSON.parse(institute.amenities);
            if (Array.isArray(parsed)) amenitiesList = parsed;
        } catch {
            amenitiesList = [];
        }
    }

    return (
        <div className="min-h-screen bg-slate-50/60 font-sans pb-16">
            {/* Header Breadcrumb */}
            <div className="bg-white border-b border-slate-200/80 py-3 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Link href="/" className="hover:text-blue-600">Home</Link>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    <Link href="/institutes" className="hover:text-blue-600">Institutes</Link>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-slate-900 truncate">{institute.institutionName}</span>
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6">
                
                {/* Cover Image Banner (if uploaded) */}
                {institute.coverPhoto && (
                    <div className="w-full h-44 sm:h-60 rounded-3xl overflow-hidden border border-slate-200/90 shadow-xs bg-slate-200">
                        <img
                            src={institute.coverPhoto}
                            alt={`${institute.institutionName} cover`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* Justdial-style Business Profile Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col md:flex-row justify-between gap-6 relative">
                    <div className="space-y-3 max-w-2xl">
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                                {institute.user?.profilePhoto ? (
                                    <img
                                        src={institute.user.profilePhoto}
                                        alt={`${institute.institutionName} logo`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <Building2 className="w-8 h-8 text-slate-400" />
                                )}
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2.5 flex-wrap">
                                    <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-wider border border-blue-200">
                                        {institute.institutionType?.replace(/_/g, " ")}
                                    </span>
                                    {institute.isVerified && (
                                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 border border-emerald-200">
                                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                                            <span>Verified Centre</span>
                                        </span>
                                    )}
                                </div>

                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                                    {institute.institutionName}
                                </h1>
                            </div>
                        </div>

                        {institute.tagline && (
                            <p className="text-xs sm:text-sm font-semibold text-slate-600">
                                {institute.tagline}
                            </p>
                        )}

                        <div className="space-y-1.5 text-xs text-slate-600 font-medium pt-1">
                            <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                <span>{institute.user?.address || "Vijayawada, Andhra Pradesh"}</span>
                            </div>
                            {institute.operatingHours && (
                                <div className="flex items-center gap-2 text-slate-500">
                                    <Clock className="w-4 h-4 text-blue-500 shrink-0" />
                                    <span>{institute.operatingHours}</span>
                                </div>
                            )}
                            {institute.website && (
                                <div className="flex items-center gap-2 text-blue-600 font-bold">
                                    <Globe className="w-4 h-4 text-blue-500 shrink-0" />
                                    <a href={institute.website} target="_blank" rel="noreferrer" className="hover:underline">
                                        Official Website
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Quick Call / WhatsApp Action Box */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/90 flex flex-col justify-between space-y-4 shrink-0 sm:min-w-[240px]">
                        <div className="space-y-1 text-center sm:text-left">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Direct Enquiries</span>
                            <div className="text-sm font-black text-slate-900">{institute.contactPersonName || "Admission Desk"}</div>
                            <div className="text-xs text-slate-500 font-bold">{institute.contactPersonDesignation || "Center Head"}</div>
                        </div>

                        <div className="space-y-2">
                            <a
                                href={`tel:${institute.user?.phone}`}
                                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
                            >
                                <Phone className="w-4 h-4" />
                                <span>Call Centre</span>
                            </a>
                            {institute.whatsappNumber && (
                                <a
                                    href={`https://wa.me/91${institute.whatsappNumber.replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(institute.institutionName)},%20I%20saw%20your%20profile%20on%20AACHARYA%20and%20want%20to%20know%20about%20admissions`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
                                >
                                    <MessageSquare className="w-4 h-4" />
                                    <span>Chat on WhatsApp</span>
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left: Courses & Details */}
                    <div className="lg:col-span-2 space-y-6">
                        
                        {/* Courses Section */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
                            <div className="space-y-1">
                                <h2 className="text-lg font-black text-slate-900">Programs &amp; Batches Offered</h2>
                                <p className="text-xs text-slate-500 font-medium">Select a course to enquire or request a demo class</p>
                            </div>

                            {institute.courses?.length === 0 ? (
                                <p className="text-xs text-slate-400 font-medium">No courses listed currently.</p>
                            ) : (
                                <div className="space-y-3">
                                    {institute.courses?.map((course: any) => (
                                        <div
                                            key={course.id}
                                            className="p-4 rounded-2xl border border-slate-200/80 hover:border-blue-400 bg-slate-50/50 hover:bg-white transition-all space-y-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                        >
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                                                        {course.category}
                                                    </span>
                                                    <span className="text-xs font-bold text-slate-500">• {course.mode}</span>
                                                </div>
                                                <h3 className="text-sm font-black text-slate-900">{course.courseName}</h3>
                                                {course.batchTiming && (
                                                    <p className="text-[11px] text-slate-500 font-medium">Batch: {course.batchTiming}</p>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/60">
                                                {course.feeAmount && (
                                                    <div className="text-right">
                                                        <div className="text-sm font-black text-slate-900">₹{course.feeAmount.toLocaleString()}</div>
                                                        <div className="text-[10px] text-slate-400 font-bold">{course.feePeriod || "/month"}</div>
                                                    </div>
                                                )}
                                                <button
                                                    onClick={() => {
                                                        setSelectedCourse(course.id);
                                                        window.scrollTo({ top: 300, behavior: "smooth" });
                                                    }}
                                                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase"
                                                >
                                                    Enquire
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* About Section */}
                        {institute.about && (
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-2">
                                <h2 className="text-lg font-black text-slate-900">About the Institution</h2>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium whitespace-pre-line">
                                    {institute.about}
                                </p>
                            </div>
                        )}

                        {/* Faculty & Coaches (when available) */}
                        {institute.faculty?.length > 0 && (
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
                                <div className="space-y-1">
                                    <h2 className="text-lg font-black text-slate-900">Faculty &amp; Coaches</h2>
                                    <p className="text-xs text-slate-500 font-medium">Experienced mentors guiding students at this centre</p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {institute.faculty.map((member: any) => (
                                        <div key={member.id} className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex items-start gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                                                {member.photo ? (
                                                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <Users className="w-5 h-5 text-slate-400" />
                                                )}
                                            </div>
                                            <div className="min-w-0 space-y-0.5">
                                                <h3 className="text-sm font-black text-slate-900 truncate">{member.name}</h3>
                                                <p className="text-xs font-bold text-blue-600 truncate">{member.designation}</p>
                                                <p className="text-[11px] font-medium text-slate-500">
                                                    {member.qualification} • {member.experience}
                                                </p>
                                                {member.specialization && (
                                                    <p className="text-[11px] font-semibold text-slate-600">{member.specialization}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Amenities */}
                        {amenitiesList.length > 0 && (
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-3">
                                <h2 className="text-lg font-black text-slate-900">Facilities &amp; Amenities</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                    {amenitiesList.map((a: string, i: number) => (
                                        <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs font-bold text-slate-700">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>{a}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Right: Justdial-Style Instant Enquiry Form */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm sticky top-20 space-y-4">
                            <div className="space-y-1">
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-wider">Instant Callback</span>
                                <h3 className="text-base font-black text-slate-900">Enquire with this Centre</h3>
                                <p className="text-xs text-slate-500 font-medium">Get course syllabus, batch timings, and fee quotes directly</p>
                            </div>

                            {submitted ? (
                                <div className="p-6 bg-emerald-50 rounded-2xl text-center space-y-2 border border-emerald-200">
                                    <Check className="w-8 h-8 text-emerald-600 mx-auto" />
                                    <h4 className="text-sm font-black text-emerald-950">Enquiry Submitted!</h4>
                                    <p className="text-xs text-emerald-800 font-medium">
                                        The institute management has received your contact details and will call you soon.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleEnquirySubmit} className="space-y-3">
                                    <div className="space-y-1">
                                        <label className="text-[11px] font-black uppercase text-slate-400">Student Name *</label>
                                        <input
                                            type="text"
                                            placeholder="Student full name"
                                            value={enquiry.studentName}
                                            onChange={(e) => setEnquiry({ ...enquiry, studentName: e.target.value })}
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50/50"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[11px] font-black uppercase text-slate-400">Mobile Phone *</label>
                                        <input
                                            type="tel"
                                            placeholder="10-digit mobile number"
                                            value={enquiry.phone}
                                            onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50/50"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[11px] font-black uppercase text-slate-400">Class / Grade</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Class 10 / Intermediate / Chess Beginner"
                                            value={enquiry.studentClass}
                                            onChange={(e) => setEnquiry({ ...enquiry, studentClass: e.target.value })}
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50/50"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[11px] font-black uppercase text-slate-400">Message / Requirements</label>
                                        <textarea
                                            rows={2}
                                            placeholder="Tell them what you are looking for..."
                                            value={enquiry.message}
                                            onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50/50"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5"
                                    >
                                        {submitting ? "Sending..." : "Request Call Back"}
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
