import type { Metadata } from "next";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import PlanTools from "@/components/PlanTools";

export const metadata: Metadata = {
  title: "Course Fees, Instalments and Eligibility",
  description: "Check which safety courses you can join, work out a monthly instalment, and compare IOSH, OSHA, OTHM, ISO and diploma courses side by side.",
  alternates: { canonical: "/plan" },
};

export default function PlanPage() {
  return (
    <main>
      <PageHead title="Fees and eligibility" text="Find out what you can join, what it would be per month, and how the courses compare. No sign-up needed.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#instalments" className="btn btn-line">Monthly planner</a>
          <a href="#compare" className="btn btn-line">Compare courses</a>
        </div>
      </PageHead>
      <PlanTools />
      <Closing title="Get the exact fee" text="Tell us the course and we will send the fee and the next batch date." message="Hi Zenith, please send me the fee and next batch date for: " />
      <Footer />
    </main>
  );
}
