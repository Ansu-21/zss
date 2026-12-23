import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Gallery: Classes, Drills and Events",
  description: "Photos of training sessions, the Trichy centre and events at Zenith Safety Solutions.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main>
      <PageHead title="Inside Zenith" text="Classes, drills, the centre and events over the years." />
      <div className="wrap band !pt-12"><Gallery /></div>
      <Footer />
    </main>
  );
}
