import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Safety Quiz: Five Questions and a Course Reward",
  description: "Answer five safety questions. Get three right and spin the wheel for a course discount or a free study kit.",
  alternates: { canonical: "/quiz" },
};

export default function QuizPage() {
  return <main><Quiz /><Footer /></main>;
}
