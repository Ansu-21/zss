// Google Reviews data — SINGLE SOURCE OF TRUTH for the rating shown on the
// site and emitted as AggregateRating structured data.
//
// IMPORTANT: keep these numbers in sync with the REAL Google Business
// listing (search "Zenith Safety Solutions Trichy" on Google Maps).
// Search engines can cross-check structured data against the live listing;
// inflated numbers risk a manual penalty. Update ratingValue/ratingCount
// whenever the listing moves.

export const googleReviews = {
  ratingValue: 4.8,   // ← replace with the live Google rating
  ratingCount: 92,    // ← replace with the live review count
  // "Write a review" / listing link — from the existing Maps embed place id.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=zenith+safety+solutions+trichy",
};
