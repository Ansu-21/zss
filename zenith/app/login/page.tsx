import type { Metadata } from "next";
import CareerPlan from "@/components/CareerPlan";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Get a Safety Career Plan",
  description: "Answer four questions and see which safety courses to take first, and in what order.",
  alternates: { canonical: "/login" },
};

export default function CareerPlanPage() {
  return <main><CareerPlan /><Footer /></main>;
}
