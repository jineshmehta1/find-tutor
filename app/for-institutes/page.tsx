import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2, Users, BookOpen, ShieldCheck, ArrowRight, CheckCircle2,
  Sparkles, Layers, Target, PhoneCall, Globe, Check
} from "lucide-react";

export const metadata: Metadata = {
  title: "List Your Institute – Partner with AACHARYA",
  description:
    "Register your tuition academy, test-prep coaching centre, or activity studio on AACHARYA. Receive verified student leads, showcase faculty, and publish course batches.",
  keywords: ["list coaching institute", "academy partnership Vijayawada", "coaching centre leads", "institute registration"],
  alternates: { canonical: "/for-institutes" },
};

export default function ForInstitutesPage() {
  const instituteTypes = [
    "Coaching Centres & Tuition Academies",
    "Competitive Test-Prep (JEE / NEET / Foundation)",
    "Chess & Sports Academies",
    "Robotics, Coding & STEM Studios",
    "Preschools & Early Childhood Centres",
    "Music, Classical Dance & Fine Arts Schools",
  ];

  const features = [
    {
      title: "Direct Student Leads (Lead Box)",
      desc: "Receive real-time inquiries from students and parents actively searching for classroom batches in your area.",
      icon: Target,
    },
    {
      title: "Course & Batch Showcase",
      desc: "Publish your programs, upcoming batch start dates, timings, syllabus outlines, and fee structures.",
      icon: BookOpen,
    },
    {
      title: "Faculty & Facility Profiles",
      desc: "Highlight your expert educators, smart classrooms, libraries, AC facilities, and mock test infrastructure.",
      icon: Building2,
    },
    {
      title: "Verified Partner Badge",
      desc: "Stand out on Google and local searches with our verified institutional seal of quality education.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#091a30] via-[#0f223a] to-[#091a30] text-white pt-16 sm:pt-20 pb-16 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto space-y-6 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>Institutional Partner Program</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Fill Your Batches. <br />
                <span className="text-amber-400">Reach Motivated Learners.</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl font-medium leading-relaxed">
                Connect your coaching centre, academy, or learning studio with thousands of local families searching for structured group programs on AACHARYA.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/signup/institute"
                  className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-amber-500/20 inline-flex items-center justify-center gap-2"
                >
                  <span>List Your Institute Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/institutes"
                  className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-white/20 inline-flex items-center justify-center"
                >
                  <span>Explore Listed Institutes</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md space-y-4 text-left">
              <h3 className="text-base font-black text-amber-400 uppercase tracking-wider">Who Can Register?</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 font-medium">
                {instituteTypes.map((t, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-18 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-amber-600">Enterprise Growth Tools</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Built for Education Providers</h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">Manage admissions, batch announcements, and student inquiries from one centralized dashboard.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-slate-900">{f.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-[#091a30] rounded-3xl p-8 sm:p-12 text-white text-center space-y-5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">Expand Your Institution&apos;s Reach</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-medium">
            Join AACHARYA&apos;s directory of coaching institutes and academies. Verified onboarding takes just minutes.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/signup/institute"
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all inline-flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <span>Register Your Institution</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-white/20 inline-flex items-center"
            >
              <span>Institute Portal Login</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions for Institutes */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-amber-600">Got Questions?</span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-950">Institute Partnership FAQs</h3>
        </div>
        <div className="grid gap-3">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1.5">
            <h4 className="font-bold text-sm text-slate-900">How do student inquiries reach my institute?</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              When students or parents browse your profile or courses and submit an enquiry, the lead appears in real-time in your institute Lead Box with their phone number, grade, and course requirement.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1.5">
            <h4 className="font-bold text-sm text-slate-900">Can we list multiple branches or batches?</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Yes, you can publish unlimited courses and batches with specific morning/evening schedules, fees, and faculty member details.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1.5">
            <h4 className="font-bold text-sm text-slate-900">What does the Verified Partner badge require?</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              We verify your centre&apos;s physical presence, operating hours, and basic documentation to ensure maximum trust for enrolled students and parents.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
