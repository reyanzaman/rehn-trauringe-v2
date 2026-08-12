export const navigation = [
  { label: "Home", href: "#home", section: "home" },
  { label: "Rings", href: "#rings", section: "rings" },
  { label: "Watches", href: "#watches", section: "watches" },
  { label: "Services", href: "#services", section: "services" },
  { label: "Brands", href: "#brands", section: "brands" },
  { label: "About", href: "#craft", section: "craft" },
  { label: "Contact", href: "#contact", section: "contact" },
] as const;

export const services = [
  {
    id: "watchmaker-workshop",
    title: "Watchmaker's Workshop",
    description:
      "Care, maintenance and precise craftsmanship for the watches you value.",
    action: "Discover the service",
  },
  {
    id: "wedding-ring-consultation",
    title: "Wedding Ring Consultation",
    description:
      "A personal conversation about form, material and the rings you are looking for.",
    action: "Book an appointment",
  },
  {
    id: "goldsmiths",
    title: "Goldsmiths",
    description:
      "Jewellery work shaped around individual details, materials and ideas.",
    action: "Discover the service",
  },
  {
    id: "ear-piercing",
    title: "Ear Piercing",
    description:
      "Plan your ear-piercing appointment with the Rehn team.",
    action: "Book an appointment",
  },
  {
    id: "jewellery-watches",
    title: "Jewelry & Watches",
    description:
      "Explore jewellery and watches selected for different moments and styles.",
    action: "Discover the collection",
  },
] as const;

export const brands = [
  { name: "Dugena", file: "dugena.png", width: 634, height: 406 },
  { name: "Casio", file: "casio.png", width: 743, height: 203 },
  { name: "Hamilton", file: "hamilton.png", width: 689, height: 228 },
  { name: "Citizen", file: "citizen.png", width: 743, height: 199 },
  { name: "Boccia", file: "boccia.png", width: 693, height: 319 },
  { name: "Festina", file: "festina.png", width: 742, height: 483 },
  { name: "Regent", file: "regent.png", width: 743, height: 212 },
  { name: "Junghans", file: "junghans.png", width: 743, height: 325 },
  { name: "Bering", file: "bering.png", width: 732, height: 173 },
  { name: "Tissot", file: "tissot.png", width: 741, height: 315 },
  { name: "s.Oliver", file: "soliver.png", width: 758, height: 509 },
  { name: "Waidzeit", file: "waidzeit.png", width: 743, height: 325 },
] as const;

// Verified against the official Juwelier C. Rehn contact and opening-hours pages.
export const contactDetails = {
  address: "Kronstraße 24, 76829 Landau in der Pfalz",
  phone: "06341 / 919110",
  phoneHref: "+496341919110",
  email: "info@juwelier-rehn.de",
  directions:
    "https://www.google.com/maps/search/?api=1&query=Kronstra%C3%9Fe%2024%2C%2076829%20Landau%20in%20der%20Pfalz",
  hours: [
    ["Monday", "Closed"],
    ["Tuesday–Friday", "09:30–13:00 · 14:00–18:00"],
    ["Saturday", "09:00–14:00"],
    ["Sunday", "Closed"],
  ],
} as const;
