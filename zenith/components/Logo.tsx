import Image from "next/image";

const White = ({ className = "" }) => <Image src="/images/logo/logo-white.png" alt="Zenith Safety Solutions" width={220} height={54} className={`h-[50px] w-auto ${className}`} />;

// `light` is for blue bands, where the white logo is used in both themes.
export default function Logo({ light = false }: { light?: boolean }) {
  if (light) return <White />;
  return (
    <>
      <Image src="/images/logo/logo-dark.png" alt="Zenith Safety Solutions" width={214} height={50} className="h-[46px] w-auto dark:hidden" />
      <White className="hidden dark:block" />
    </>
  );
}
