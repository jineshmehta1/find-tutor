import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "List Your Institute / Coaching Centre – AACHARYA",
  description:
    "Register your coaching academy, preschool, activity centre, or tuition institute on AACHARYA. Get verified, post courses and batches, and receive direct student leads nearby.",
  keywords: [
    "coaching centre registration",
    "list institute Vijayawada",
    "coaching academy leads",
    "preschool listing",
    "tuition institute partner",
  ],
  alternates: {
    canonical: "/signup/institute",
  },
  openGraph: {
    title: "List Your Coaching Academy or Institute – AACHARYA",
    description:
      "Grow your institution. Reach students searching for coaching, foundation courses, and skill development classes in your city.",
    url: "/signup/institute",
    type: "website",
  },
};

export default function InstituteSignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
