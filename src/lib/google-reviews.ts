export type GoogleReviewsConfig = { reviewUrl?: string; businessProfileUrl?: string };

function publicUrl(value: string | undefined) {
  if (!value) return undefined;
  try { const url = new URL(value.trim()); return url.protocol === "https:" ? url.toString() : undefined; } catch { return undefined; }
}

export const googleReviewsConfig: GoogleReviewsConfig = {
  reviewUrl: publicUrl(process.env.GOOGLE_REVIEW_URL),
  businessProfileUrl: publicUrl(process.env.GOOGLE_BUSINESS_PROFILE_URL),
};
