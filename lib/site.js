export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const LOCALES = ["fa", "en"];
export const DEFAULT_LOCALE = "fa";

export const PERSON = {
  englishName: "Amirmahdi Moserzadeh",
  persianName: "امیرمهدی مصرزاده",
  email: "moserzadehamir1390@gmail.com",
  github: "https://github.com/amirm9097",
  codeforces: "https://codeforces.com/profile/A.MSR",
  codeforcesHandle: "A.MSR"
};

export function validLocale(locale) {
  return LOCALES.includes(locale);
}
