/**
 * Single source of truth for site-wide settings.
 * Change `launchDate` and the entire site updates.
 */

const launchDate = "2027-10-27T10:00:00+02:00";
const releaseDate = new Date(launchDate).toLocaleDateString("en-GB", {
  timeZone: "Africa/Harare",
  dateStyle: "long"
});

export const site = {
  title: "God's Grace",
  bookTitle: "God's grace brought me this face and the same grace will carry me through",
  subtitle: "From Trauma to Triumph. A story of grace that heals",
  author: "Varaidzo Pauline Chigumbu",
  /** ISO date string — drives hero/book countdowns and 28-day unlock schedule. */
  launchDate,
  releaseDate,
  launchLabel: `Launching ${releaseDate}`,
  /** Pre-launch countdown shows days/hours/min/sec to this date. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    email: "hello@godsgrace.book",
    /** E.164 format, no +. Placeholder until Pauline supplies the real number. */
    whatsapp: "263770000000",
    whatsappGreeting:
      "Hello Pauline, I just visited the God's Grace website and I'd love to connect."
  },

  causes: [
    {
      name: "The Okanti Foundation",
      blurb:
        "Supporting families of chronically ill children in need of critical care, medication, or transplants.",
      url: "#"
    },
    {
      name: "Gender-Based Violence Response",
      blurb:
        "Empowering safe spaces, therapy access, and legal support for survivors.",
      url: "#"
    }
  ]
} as const;

export const launchDateMs = new Date(site.launchDate).getTime();

/** Day 1 of the 28-day countdown — 28 days before launch day. */
export const countdownStartMs = launchDateMs - 28 * 24 * 60 * 60 * 1000;

export function whatsappLink(number = site.social.whatsapp, text = site.social.whatsappGreeting) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
