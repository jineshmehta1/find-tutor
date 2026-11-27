"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Search, MapPin, Building2, BookOpen, Clock, Users,
  ShieldCheck, Phone, ArrowRight, Loader2, Sparkles, Filter,
  CheckCircle2, Globe, ChevronRight, X
} from "lucide-react";

interface InstituteCourse {
  id: string;
  courseName: string;
  category: string;
  mode: string;
  batchTiming: string | null;
  feeAmount: number | null;
  feePeriod: string | null;
}

interface InstituteItem {
  id: string;
  institutionName: string;
  institutionType: string;
  tagline: string | null;
  about: string | null;
  website: string | null;
  whatsappNumber: string | null;
  operatingHours: string | null;
  amenities: string | null;
  coverPhoto: string | null;
  isVerified: boolean;
  user: {
    address: string;
    latitude: number | null;
    longitude: number | null;
    profilePhoto: string | null;
  };
  courses: InstituteCourse[];
  _count: {
    courses: number;
    faculty: number;
  };
}

const CATEGORIES = [
  { label: "All Categories", value: "ALL" },
  { label: "Coaching Centres", value: "COACHING_CENTRE" },
  { label: "Academies & Sports", value: "ACADEMY" },
  { label: "Test Prep (JEE / NEET)", value: "COLLEGE_PREP" },
  { label: "Activity Studios", value: "ACTIVITY_STUDIO" },
  { label: "Preschools & Daycares", value: "PRESCHOOL_DAYCARE" },
  { label: "Training Institutes", value: "TRAINING_INSTITUTE" },
];

export default function InstitutesClient() {
  const [institutes, setInstitutes] = useState<InstituteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [visibleCount, setVisibleCount] = useState(10);

  useEffect(() => {
    fetchInstitutes();
  }, []);

  const fetchInstitutes = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/institutes");
      if (!res.ok) throw new Error("Failed to load institutes");
      const data = await res.json();
      setInstitutes(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || "Failed to load institutes");
    } finally {
      setLoading(false);
    }
  };

  const filteredInstitutes = useMemo(() => {
    return institutes.filter((inst) => {
      // Category filter
      if (selectedCategory !== "ALL" && inst.institutionType !== selectedCategory) {
        return false;
      }

      // Name & text search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const nameMatch = inst.institutionName.toLowerCase().includes(q);
        const taglineMatch = inst.tagline?.toLowerCase().includes(q);
        const aboutMatch = inst.about?.toLowerCase().includes(q);
        const courseMatch = inst.courses?.some(c => c.courseName.toLowerCase().includes(q));
        if (!nameMatch && !taglineMatch && !aboutMatch && !courseMatch) return false;
      }

      // Location search
      if (locationQuery.trim()) {
        const l = locationQuery.toLowerCase().trim();
        const addressMatch = inst.user?.address?.toLowerCase().includes(l);
        if (!addressMatch) return false;
      }

      return true;
    });
  }, [institutes, selectedCategory, searchQuery, locationQuery]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#091a30] to-[#0f223a] text-white pt-12 sm:pt-16 pb-12 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto space-y-4 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[10px] font-black uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>Institutional Directory</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Find Coaching Centres &amp; Academies
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-medium">
            Explore verified tuition institutes, competitive coaching batches, sports academies, and activity studios nearby.
          </p>

          {/* Search Bar Container */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-12 gap-2.5 max-w-3xl">
            <div className="sm:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by institute name, subject, or course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-xs font-bold outline-none shadow-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="sm:col-span-4 relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Locality (e.g. Bhavanipuram)..."
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-xs font-bold outline-none shadow-sm"
              />
              {locationQuery && (
                <button onClick={() => setLocationQuery("")} className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="sm:col-span-2">
              <button
                type="button"
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                <span>Filter</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((c) => {
            const isSelected = selectedCategory === c.value;
            return (
              <button
                key={c.value}
                onClick={() => setSelectedCategory(c.value)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
          <span>Showing {filteredInstitutes.length} {filteredInstitutes.length === 1 ? "institution" : "institutions"}</span>
          <Link href="/for-institutes" className="text-amber-600 hover:underline flex items-center gap-1">
            <span>Own a coaching centre? List it here</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
            <span className="text-xs font-bold text-slate-400">Loading registered centres...</span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-rose-50 text-rose-800 p-6 rounded-2xl border border-rose-200 text-center space-y-2">
            <h3 className="text-sm font-black">Unable to load institutes</h3>
            <p className="text-xs font-medium">{error}</p>
            <button
              onClick={fetchInstitutes}
              className="mt-2 px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredInstitutes.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/90 shadow-xs space-y-3">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-black text-slate-800">No Institutes Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
              We couldn&apos;t find any coaching centres matching your search criteria. Try modifying your search keywords or location.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setLocationQuery("");
                setSelectedCategory("ALL");
              }}
              className="px-4 py-2 bg-slate-900 text-white text-xs font-black rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Listing Cards Grid */}
        {!loading && !error && filteredInstitutes.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {filteredInstitutes.slice(0, visibleCount).map((inst) => (
                <div
                  key={inst.id}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                        {inst.institutionType?.replace(/_/g, " ")}
                      </span>
                      {inst.isVerified && (
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>

                    {/* Logo, Title & Tagline */}
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                        {inst.user?.profilePhoto ? (
                          <img
                            src={inst.user.profilePhoto}
                            alt={inst.institutionName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Building2 className="w-6 h-6 text-slate-400" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-600 transition-colors truncate">
                          {inst.institutionName}
                        </h3>
                        {(inst.tagline || inst.about) && (
                          <p className="text-xs font-medium text-slate-500 mt-0.5 line-clamp-2">
                            {inst.tagline || inst.about}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-2 text-xs font-medium text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{inst.user?.address || "Vijayawada, Andhra Pradesh"}</span>
                    </div>

                    {/* Course Previews */}
                    {inst.courses?.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-100">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                          Popular Courses ({inst._count?.courses || inst.courses.length}):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {inst.courses.slice(0, 3).map((c) => (
                            <span
                              key={c.id}
                              className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold"
                            >
                              {c.courseName}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer Actions */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-[11px] font-bold text-slate-400">
                      {inst.operatingHours ? (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span className="truncate max-w-[140px]">{inst.operatingHours}</span>
                        </span>
                      ) : (
                        <span>Admissions Open</span>
                      )}
                    </div>

                    <Link
                      href={`/institute/${inst.id}`}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center gap-1.5"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {visibleCount < filteredInstitutes.length && (
              <div className="pt-6 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 10)}
                  className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-xl text-xs font-black uppercase tracking-wider shadow-xs transition-all"
                >
                  Load More Institutes ({filteredInstitutes.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
