import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Institute Portal – AACHARYA",
  description: "Manage your coaching centre leads, courses, batches, and enquiries.",
};

export default function InstituteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {children}
    </div>
  );
}
