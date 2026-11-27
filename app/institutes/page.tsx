import type { Metadata } from "next";
import InstitutesClient from "./institutes-client";

export const metadata: Metadata = {
  title: "Find Coaching Centres & Academies Nearby – AACHARYA",
  description:
    "Discover verified coaching institutes, test-prep academies, tuition centres, and activity studios near you. Filter by program, category, and locality.",
  keywords: ["coaching centres Vijayawada", "tuition institutes nearby", "IIT JEE coaching", "chess academy", "robotics centre"],
  alternates: { canonical: "/institutes" },
};

export default function InstitutesSearchPage() {
  return <InstitutesClient />;
}
