import Img from "./Img";
import { image } from "@/lib/site";

const Wordmark = ({ light }: { light?: boolean }) => (
  <span className={`block text-[22px] font-extrabold leading-[1.05] tracking-[-0.02em] ${light ? "text-white" : "text-ink"}`}>
    Zenith<span className="block text-[13px] font-semibold tracking-normal opacity-80">Safety Solutions</span>
  </span>
);

// `light` is for blue bands, where the white logo is used in both themes.
export default function Logo({ light = false }: { light?: boolean }) {
  const white = <Img eager src={image("logo/logo-white.png")} alt="Zenith Safety Solutions" className="h-12 w-auto" fallback={<Wordmark light />} />;
  if (light) return white;
  return (
    <>
      <span className="dark:hidden"><Img eager src={image("logo/logo-dark.png")} alt="Zenith Safety Solutions" className="h-12 w-auto" fallback={<Wordmark />} /></span>
      <span className="hidden dark:block">{white}</span>
    </>
  );
}
