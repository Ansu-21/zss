import { googleReviews } from "@/data/reviews";

// Third-party proof strip: the institute's Google rating, linking straight
// to the listing so visitors can verify it themselves — which is exactly
// why it converts better than self-declared stars.
export default function GoogleRating() {
  const { ratingValue, ratingCount, mapsUrl } = googleReviews;
  const full = Math.floor(ratingValue);
  const frac = ratingValue - full;

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="lift inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border bd bg-card px-5 py-3.5"
      aria-label={`Rated ${ratingValue} out of 5 on Google from ${ratingCount} reviews — read them on Google Maps`}
    >
      {/* Google "G" */}
      <svg width="24" height="24" viewBox="0 0 48 48" aria-hidden>
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>

      <span className="flex items-center gap-1" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} width="17" height="17" viewBox="0 0 24 24">
            <defs>
              <linearGradient id={`gstar-${i}`}>
                <stop offset={i < full ? "100%" : i === full ? `${frac * 100}%` : "0%"} stopColor="#C9A227" />
                <stop offset={i < full ? "100%" : i === full ? `${frac * 100}%` : "0%"} stopColor="var(--border)" />
              </linearGradient>
            </defs>
            <path fill={`url(#gstar-${i})`} d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 21l1.4-6.8L2.2 9.5l6.9-.8L12 2z" />
          </svg>
        ))}
      </span>

      <span className="text-[15px] font-bold text-app" aria-hidden>{ratingValue}</span>
      <span className="text-[13.5px] text-2" aria-hidden>
        on Google · {ratingCount} reviews
      </span>
      <span className="text-[13.5px] font-semibold" style={{ color: "var(--color-sky)" }} aria-hidden>
        Read them →
      </span>
    </a>
  );
}
