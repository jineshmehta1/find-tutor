import type { Metadata } from "next";
import Link from "next/link";
import {
  Swords, Activity, Music, Palette, Cpu, Users, Star,
  ShieldCheck, ArrowRight, CheckCircle2, Sparkles, Trophy,
  HeartHandshake, BrainCircuit
} from "lucide-react";

export const metadata: Metadata = {
  title: "Coach on AACHARYA – For Chess, Robotics, Abacus & Activity Mentors",
  description:
    "Join AACHARYA as a professional coach for Chess, Abacus, Robotics, Coding, Yoga, Music, Dance, and Art. Connect with interested students and families nearby.",
  keywords: ["chess coach jobs", "robotics trainer", "abacus teacher", "activity coaching Vijayawada", "music tutor"],
  alternates: { canonical: "/for-coaches" },
};

export default function ForCoachesPage() {
  const activities = [
    { title: "Chess Mentoring", icon: Swords, desc: "FIDE rated and beginner training for aspiring young grandmasters." },
    { title: "Robotics & Coding", icon: Cpu, desc: "Hands-on STEM, Arduino, Python, and young engineer workshops." },
    { title: "Abacus & Mental Math", icon: BrainCircuit, desc: "Cognitive mental calculation and speed arithmetic coaching." },
    { title: "Music & Arts", icon: Music, desc: "Vocal, instrumental, classical dance, drawing, and creative expression." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#091a30] via-[#0f223a] to-[#091a30] text-white pt-16 sm:pt-20 pb-16 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto space-y-6 relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>For Activity &amp; Skill Mentors</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Inspire the Next Generation. <br />
                <span className="text-amber-400">Coach With Confidence.</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl font-medium leading-relaxed">
                AACHARYA is more than academics. We connect skilled activity coaches in Chess, Robotics, Abacus, Coding, Music, and Yoga directly with passionate learners.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/signup/teacher"
                  className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-amber-500/20 inline-flex items-center justify-center gap-2"
                >
                  <span>Register as a Coach</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/find-tutor-nearby?type=coach"
                  className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-white/20 inline-flex items-center justify-center"
                >
                  <span>Explore Coach Profiles</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md space-y-4 text-left">
              <h3 className="text-base font-black text-amber-400 uppercase tracking-wider">Coach Partner Perks</h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-200 font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Showcase tournament achievements and student accolades.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Offer 1-on-1 private training or small weekend batch sessions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Direct contact with parents looking specifically for extracurriculars.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Coaching Categories */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-18 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-amber-600">Coaching Disciplines</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Areas of High Parent Demand</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {activities.map((act, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600">
                <act.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-slate-900">{act.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{act.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-[#091a30] rounded-3xl p-8 sm:p-12 text-white text-center space-y-5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">Join AACHARYA as a Coach Today</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-medium">
            Turn your passion for chess, robotics, arts, or wellness into a rewarding mentorship practice.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/signup/teacher"
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition-all inline-flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <span>Register as an Activity Coach</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-white/20 inline-flex items-center"
            >
              <span>Coach Login</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Coach FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-amber-600">Coach Guidance</span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-950">Frequently Asked Questions</h3>
        </div>
        <div className="grid gap-3">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1.5">
            <h4 className="font-bold text-sm text-slate-900">What activity coaching areas can I register for?</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              We welcome mentors in Chess, Robotics, Abacus, Coding, Music (vocal and instrumental), Dance, Art & Craft, Yoga, and competitive sports.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-1.5">
            <h4 className="font-bold text-sm text-slate-900">Can I conduct weekend batches or group workshops?</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Yes, you can structure your availability for both individual 1-on-1 home training sessions and group weekend workshops.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
