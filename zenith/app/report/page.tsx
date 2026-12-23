import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ReportView from "@/components/ReportView";

export const metadata: Metadata = { title: "Your Career Plan", robots: { index: false } };

export default function ReportPage() {
  return <main><ReportView /><Footer /></main>;
}
