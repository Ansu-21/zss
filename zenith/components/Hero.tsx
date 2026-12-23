import Link from "next/link";
import SiteScene from "./SiteScene";
import { courses } from "@/data/courses";
import { whatsapp } from "@/lib/site";

export default function Hero() {
  return (
    <section className="on-blue relative overflow-hidden">
      <SiteScene id="wide" viewBox="0 0 1600 900" className="absolute inset-0 hidden h-full w-full lg:block" />
      <div className="wrap relative pb-10 pt-12 lg:flex lg:min-h-[min(760px,calc(100vh-77px))] lg:flex-col lg:justify-center lg:py-20">
        <h1 className="h1 max-w-[10ch] lg:!text-[clamp(52px,5.500vw,84px)]">Everyone goes home safe.</h1>
        <p className="lead mt-6 max-w-[34ch] font-medium">
          That is the job of a safety officer. Learn it in Trichy or online, with {courses.length} courses from one-day certificates to IOSH, OSHA and ISO lead auditor.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/courses" className="btn btn-hi">See all courses</Link>
          <a href={whatsapp("Hi Zenith, I'd like to book a free counselling session.")} className="btn btn-line">Book free counselling</a>
        </div>
      </div>
      <SiteScene id="tall" viewBox="770 210 640 600" top={210} className="relative -mt-4 block h-[92vw] max-h-[560px] w-full lg:hidden" />
    </section>
  );
}
