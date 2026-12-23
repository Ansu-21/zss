import type { Metadata } from "next";
import { Suspense } from "react";
import Closing from "@/components/Closing";
import CourseBrowser from "@/components/CourseBrowser";
import CourseList from "@/components/CourseList";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import Sign from "@/components/Sign";
import { courses } from "@/data/courses";
import { fields } from "@/data/fields";

export const metadata: Metadata = {
  title: "Safety Courses: IOSH, OSHA, ISO, Diplomas and Certificates",
  description: `Compare ${courses.length} safety and HSE courses in Trichy and online: IOSH, OSHA 30, OTHM, ISO lead auditor, one-month diplomas and short certificates. Filter by field, level and mode.`,
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <main>
      <PageHead
        title={`${courses.length} safety courses`}
        text="From a one-day certificate to a degree-level diploma. Open any course to see what it covers, who can join and where it leads."
        aside={<div className="hidden grid-cols-3 gap-5 justify-self-end lg:grid">{fields.map((f) => <Sign key={f.id} sign={f.sign} size={104} />)}</div>}
      />
      <div className="wrap band !pt-12">
        {/* The full list is the fallback, so it is in the page before any script runs. */}
        <Suspense fallback={<div className="lg:ml-[326px]"><CourseList items={courses} /></div>}><CourseBrowser /></Suspense>
      </div>
      <Closing title="Not sure which one?" text="Tell us what you have studied and where you want to work. Counselling is free." />
      <Footer />
    </main>
  );
}
