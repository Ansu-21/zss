import type { Metadata } from "next";
import { Suspense } from "react";
import EnrolForm from "@/components/EnrolForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Enrol in a Safety Course",
  description: "Choose your course, how you want to study and when you want to start. We reply on WhatsApp with the fee and the next batch date.",
  alternates: { canonical: "/enrol" },
};

export default function EnrolPage() {
  return (
    <main>
      <div className="wrap min-h-[70vh] py-10 lg:py-16"><Suspense fallback={<h1 className="h2">Enrol in a course</h1>}><EnrolForm /></Suspense></div>
      <Footer />
    </main>
  );
}
