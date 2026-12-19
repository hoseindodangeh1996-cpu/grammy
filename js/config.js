/* =========================================================
   GRAMMY (WOMEN-ONLY) — CENTRAL CONFIGURATION
   ---------------------------------------------------------
   All editable website data lives here.
   Change values in this file only — the layout reads them.
   "Grammy" is a placeholder name: change site.name etc.
   ========================================================= */

window.SITE_CONFIG = {
  site: {
    name: "Grammy",
    shortName: "Grammy",
    location: "Yerevan, Armenia",
    tagline: "A calm, safe home for women travellers.",
    /* Optional hero photo — leave "" to show the bunk-bed illustration */
    heroImage: ""
  },

  /* ---------- LIVE DATABASE (Supabase) ----------
     Leave both empty to keep working without a database (local mode).
     supabaseUrl: "https://xxxx.supabase.co"
     supabaseAnonKey: the PUBLIC "anon" key only — never the service_role key. */
  backend: {
    supabaseUrl: "",
    supabaseAnonKey: ""
  },

  /* ---------- PRICING (DEMO VALUES — NOT REAL PRICES) ---------- */
  pricing: {
    isDemo: true,
    currency: "$",
    /* Private rooms are not confirmed yet → hidden by default */
    showPrivateRooms: false,
    plans: [
      {
        id: "daily-bed",
        group: "bed",
        title: "Daily Bed",
        price: 15,
        period: "per person / night",
        description: "A bed in a women-only shared dormitory. Ideal for short stays and travellers passing through the city."
      },
      {
        id: "monthly-bed",
        group: "bed",
        title: "Monthly Bed",
        price: 250,
        period: "per person / month",
        description: "A bed in a women-only dormitory for longer stays — one simple monthly price.",
        featured: true
      },
      {
        id: "daily-private",
        group: "private",
        title: "Daily Private Room",
        price: 50,
        period: "per room / night",
        description: "A whole room for you or your group. Availability to be confirmed by the hostel."
      },
      {
        id: "monthly-private",
        group: "private",
        title: "Monthly Private Room",
        price: 800,
        period: "per room / month",
        description: "A private room for a full month. Availability to be confirmed by the hostel."
      }
    ]
  },

  /* ---------- ROOMS (DEMO AVAILABILITY — NOT LIVE DATA) ----------
     Rooms 01–03 = upper side of the corridor
     Rooms 04–06 = lower side of the corridor
     capacity  = total beds in the room (even number = bunk beds)
     available = free beds right now                               */
  rooms: [
    { id: "01", name: "Room 01", capacity: 6, available: 2 },
    { id: "02", name: "Room 02", capacity: 4, available: 4 },
    { id: "03", name: "Room 03", capacity: 4, available: 1 },
    { id: "04", name: "Room 04", capacity: 6, available: 3 },
    { id: "05", name: "Room 05", capacity: 4, available: 0 },
    { id: "06", name: "Room 06", capacity: 4, available: 2 }
  ],

  /* ---------- SAFETY & FACILITIES (PLACEHOLDER — CONFIRM WITH HOSTEL) ---------- */
  safety: [
    { title: "Women-only dormitories", text: "Every dormitory is reserved for women guests." },
    { title: "24-hour reception", text: "Staff are available at the desk around the clock." },
    { title: "Lockable lockers", text: "Each bed has a locker so your valuables stay with you." },
    { title: "Smart key-card entry", text: "Guests enter with their own card; access is limited to the hostel." },
    { title: "CCTV in shared areas", text: "Cameras cover entrances and common spaces only, never bedrooms or bathrooms." },
    { title: "Private curtains", text: "Each bed has a curtain for privacy." }
  ],
  amenities: [
    "Hairdryer", "Iron", "Shared kitchen", "Fast Wi-Fi",
    "Washing machine", "Towels & linen", "Luggage storage", "Plug socket by every bed"
  ],

  /* ---------- SHARED SPACES (PHOTO FRAMES — REPLACE WITH REAL PHOTOS) ---------- */
  gallery: [
    { title: "Lounge", caption: "Sofas and a space to meet other guests" },
    { title: "Kitchen", caption: "Shared kitchen with cooking basics" },
    { title: "Balcony", caption: "Fresh air and a quiet corner" },
    { title: "Laundry", caption: "Washing machine and dryer" }
  ],

  /* ---------- REVIEWS (SAMPLE ONLY — NOT REAL GUESTS) ---------- */
  reviews: [
    { rating: 5, text: "Sample review: felt safe from the first night and the reception was always helpful.", author: "Sample guest" },
    { rating: 5, text: "Sample review: clean rooms, lockers that work, and a kitchen I actually enjoyed using.", author: "Sample guest" },
    { rating: 4, text: "Sample review: quiet at night, easy to reach the centre on foot.", author: "Sample guest" }
  ],

  /* ---------- LOCATION (PLACEHOLDER DISTANCES — CONFIRM) ---------- */
  nearby: [
    { place: "Metro station", detail: "about 5 min walk" },
    { place: "Bus stop", detail: "about 2 min walk" },
    { place: "Supermarket", detail: "about 3 min walk" },
    { place: "Pharmacy", detail: "about 4 min walk" },
    { place: "City centre & main square", detail: "about 15 min walk" }
  ],

  /* ---------- FAQ (PLACEHOLDER — CONFIRM WITH HOSTEL) ---------- */
  faq: [
    { q: "What time is check-in and check-out?", a: "Check-in from 14:00 and check-out by 11:00 (to be confirmed)." },
    { q: "Can I leave my luggage after check-out?", a: "Yes, luggage storage is available after you leave your room (to be confirmed)." },
    { q: "Are towels and linen included?", a: "Yes, towels and bed linen are included in your stay (to be confirmed)." },
    { q: "Can I bring a male guest?", a: "No. The dormitories and the hostel are for women guests only (house rules to be confirmed)." },
    { q: "Is there a curfew?", a: "House rules and any entry times will be sent when you book (to be confirmed)." },
    { q: "What languages does the staff speak?", a: "English, Persian and Armenian (to be confirmed)." }
  ],

  /* ---------- CONTACT ----------
     Leave a value as "" until the real detail is supplied.
     Empty values are shown as clear placeholders, never as fake links.
     whatsapp / phone: international format, e.g. "+374 XX XXX XXX"
     instagram: account name only, without "@"                      */
  contact: {
    whatsapp: "",
    phone: "",
    instagram: "",
    whatsappMessage: "Hello! I would like to book a bed at Grammy."
  }
};
