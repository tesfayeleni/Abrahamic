// ============================================================
//  businessInfo.js — CHANGE THIS FILE FOR EACH NEW CLIENT
//  Everything else (components, design) stays the same.
// ============================================================

const businessInfo = {
  // ── Brand ──────────────────────────────────────────────────
  name: "Glow Beauty Studio",
  tagline: "Luxury beauty experience in Addis",
  description:
    "We bring world-class beauty services to the heart of Addis Ababa. Whether it's a bridal transformation or a Sunday self-care ritual — you deserve to glow.",

  // ── Contact ────────────────────────────────────────────────
  whatsapp: "251911234567",           // Ethiopian number, no +
  phone: "+251 91 123 4567",
  email: "hello@glowbeauty.et",
  address: "Bole Road, Addis Ababa",
  instagram: "glowbeautystudio",      // without @
  google_maps: "https://maps.google.com",

  // ── Theme color ────────────────────────────────────────────
  // Options: "rose" | "amber" | "emerald" | "sky" | "violet" | "slate"
  theme: "rose",

  // ── Hero ───────────────────────────────────────────────────
  hero: {
    image: "/images/hero.jpg",        // 1920x1080 recommended
    badge: "Est. 2021 · Addis Ababa",
    cta_primary: "Book Appointment",
    cta_secondary: "View Services",
  },

  // ── Services ───────────────────────────────────────────────
  services: [
    {
      icon: "✦",
      title: "Bridal Makeup",
      description: "Full glam for your most important day. HD makeup, trial session included.",
      price: "From 3,500 ETB",
    },
    {
      icon: "◈",
      title: "Hair Styling",
      description: "Blowouts, braids, color treatments, and everything in between.",
      price: "From 800 ETB",
    },
    {
      icon: "◇",
      title: "Nail Art",
      description: "Gel, acrylic, and nail extensions with custom designs.",
      price: "From 400 ETB",
    },
    {
      icon: "○",
      title: "Facial & Skincare",
      description: "Deep cleansing, brightening facials tailored to your skin type.",
      price: "From 1,200 ETB",
    },
    {
      icon: "◉",
      title: "Lashes & Brows",
      description: "Volume lash sets, tinting, lamination, and microblading.",
      price: "From 600 ETB",
    },
    {
      icon: "✧",
      title: "Packages",
      description: "Full-day pamper packages for brides, birthdays, and groups.",
      price: "From 5,000 ETB",
    },
  ],

  // ── Gallery ────────────────────────────────────────────────
  // Use square or portrait images. Aim for 800x800 minimum.
  gallery: [
    "/images/gallery1.jpg",
    "/images/gallery2.jpg",
    "/images/gallery3.jpg",
    "/images/gallery4.jpg",
    "/images/gallery5.jpg",
    "/images/gallery6.jpg",
  ],

  // ── Testimonials ───────────────────────────────────────────
  testimonials: [
    {
      name: "Sara Tesfaye",
      role: "Bride, March 2024",
      text: "I cried when I saw myself in the mirror. They made me look exactly like I dreamed. Worth every birr.",
      avatar: "/images/avatar1.jpg", // optional — remove key to use initials
    },
    {
      name: "Liya Bekele",
      role: "Regular Client",
      text: "I come every two weeks. The team knows my skin better than I do at this point. Genuinely the best in Addis.",
    },
    {
      name: "Meron Hailu",
      role: "Birthday Client",
      text: "Booked the full-day package for my 30th birthday. My friends are still asking where I got my makeup done.",
      avatar: "/images/avatar3.jpg",
    },
  ],

  // ── Stats (optional, shown in hero) ───────────────────────
  stats: [
    { value: "2,400+", label: "Happy Clients" },
    { value: "4.9★", label: "Average Rating" },
    { value: "3 yrs", label: "In Business" },
  ],

  // ── Opening Hours ──────────────────────────────────────────
  hours: "Mon – Sat: 9am – 7pm  ·  Sunday: 10am – 5pm",
};

export default businessInfo;
