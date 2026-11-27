import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen, Users, Star, ShieldCheck, MapPin, ArrowRight, CheckCircle2,
  Calendar, Laptop, HeartHandshake, PhoneCall, Sparkles, ChevronRight
} from "lucide-react";

export const metadata: Metadata = {
  title: "Teach on AACHARYA – Join as a Home or Online Tutor",
  description:
    "Grow your private tutoring career with AACHARYA. Receive high-intent local student leads for CBSE, ICSE, and State Boards with 0% commission.",
  keywords: ["teach on Aacharya", "home tutor jobs", "private teacher registration", "online tutoring Vijayawada"],
  alternates: { canonical: "/for-tutors" },
};

export default function ForTutorsPage() {
  const benefits = [
    {
      title: "Direct Student Inquiries",
      desc: "Connect directly with parents seeking personalized tutoring in your locality without any middleman.",
      icon: Users,
    },
    {
      title: "0% Commission Cut",
      desc: "Keep 100% of your earnings. Negotiate your hourly and monthly tuition fees directly with parents.",
      icon: HeartHandshake,
    },
    {
      title: "Flexible Teaching Modes",
      desc: "Teach at the student's home, host students at your residence, or conduct 1-on-1 live online classes.",
      icon: Laptop,
    },
    {
      title: "Verified Trust Badge",
      desc: "Build instant trust with parents through verified credentials and authentic student reviews.",
      icon: ShieldCheck,
    },
  ];

  const steps = [
    { num: "01", title: "Create Your Profile", desc: "Add your qualifications, classes taught, subjects, and preferred localities." },
    { num: "02", title: "Get Verified", desc: "Submit your degree or ID proofs for our quick verification badge." },
    { num: "03", title: "Receive Leads", desc: "Get notified when parents in your area post matching tuition requirements." },
    { num: "04", title: "Start Teaching", desc: "Schedule a demo session, fix your schedule, and begin your lessons." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#091a30] via-[#0f223a] to-[#091a30] text-white pt-16 sm:pt-20 pb-16 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto space-y-6 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>For Academic Tutors</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Teach What You Love. <br />
                <span className="text-amber-400">Earn On Your Terms.</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl font-medium leading-relaxed">
                Join Vijayawada's trusted network of academic educators. Connect with motivated students for school subjects, board exams, and competitive foundation with zero middleman deductions.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/signup/teacher"
                  className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-amber-500/20 inline-flex items-center justify-center gap-2"
                >
                  <span>Join as a Tutor Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/find-tutor-nearby"
                  className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-white/20 inline-flex items-center justify-center"
                >
                  <span>Browse Current Tutors</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md space-y-4 text-left">
              <h3 className="text-base font-black text-amber-400 uppercase tracking-wider">Why Tutors Choose AACHARYA</h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-200 font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Verified local requirements matched by subject and distance.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Direct parent calls and WhatsApp chat connections.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Free professional teacher landing card and review showcase.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-18 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-amber-600">Platform Advantage</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Everything You Need to Succeed</h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">Built by educators for educators to make home tutoring reliable and respected.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600">
                  <b.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black text-slate-900">{b.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works Stepper */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-amber-600">Simple 4-Step Process</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">How To Get Started</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
              <span className="text-2xl font-black text-amber-500/30 block leading-none">{s.num}</span>
              <h3 className="text-sm font-black text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-[#091a30] rounded-3xl p-8 sm:p-12 text-white text-center space-y-5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">Ready to Take Your Teaching to the Next Level?</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-medium">
            Join hundreds of teachers across Vijayawada and nearby areas today. Registration takes less than 3 minutes.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/signup/teacher"
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all inline-flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <span>Register as a Tutor</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-white/20 inline-flex items-center"
            >
              <span>Teacher Login</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Tutor FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-amber-500">Tutor FAQs</span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-950">Frequently Asked Questions</h3>
        </div>
        <div className="grid gap-3">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1.5">
            <h4 className="font-bold text-sm text-slate-900">Does AACHARYA take a commission cut from my fees?</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              No. Tutors negotiate and receive tuition fees directly from parents. We do not deduct any percentage commission from your lessons.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1.5">
            <h4 className="font-bold text-sm text-slate-900">Can I teach both online and offline?</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Yes, in your profile settings you can specify whether you offer home visits, classes at your location, or 1-on-1 online video tutoring.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
