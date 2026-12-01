/** Company details as published on rathoregroup.co.in (Contact Us page). */
export const site = {
  name: "Rathore Group",
  division: "Real Estate",
  founded: 1994,
  phone: "022-28958787",
  phoneAlt: "022-28957474",
  email: "hr@rathoregroup.co",
  hours: "9 to 5 working hours",
  address: "D/1, Building No. 6, Sat Kripa CHS Ltd, Ground Floor, Behind Mumbai Bank, Prem Nagar, Borivali West, Mumbai – 400092.",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Sat+Kripa+CHS+Prem+Nagar+Borivali+West+Mumbai+400092",
  /** Approximate pin for Prem Nagar, Borivali West (used only by the portfolio map). */
  officeCoords: [19.2316, 72.8522] as [number, number],
  blurb: "Residential projects by Rathore Group: upcoming, ongoing and completed homes.",
};

export const leadership = [
  {
    name: "Mr. Ratansingh M. Rathore",
    role: "Founder / Chairman / Managing Director",
    note: "An infrastructure entrepreneur with over four decades of experience, who began the group’s journey in 1994 and continues to guide its long-term direction.",
    photo: "/images/leadership/ratansingh.webp",
  },
  {
    name: "Ms. Roopkuwar Ratansingh Rathore",
    role: "CEO & Whole Time Director",
    note: "A Master’s graduate in Strategic Marketing from Cranfield University, UK, focused on lasting client relationships and business growth.",
    photo: "/images/leadership/roopkuwar.webp",
  },
  {
    name: "Mr. Ajaypalsingh Ratansingh Rathore",
    role: "Managing Director",
    note: "A BFA Architecture graduate from Parsons School of Design, contributing to design, project execution and business development.",
    photo: "/images/leadership/ajaypalsingh.webp",
  },
];

export type ProjectStatus = "Upcoming" | "Ongoing" | "Completed";
export const statuses: ProjectStatus[] = ["Completed", "Ongoing", "Upcoming"];
export type Project = {
  name: string;
  slug: string;
  status: ProjectStatus;
  /**
   * Optional details. Cards and detail pages show each one only when it is filled in,
   * so add them here as they are confirmed. Do not add unconfirmed figures.
   */
  location?: string;
  timeline?: string;
  configuration?: string;
  summary?: string;
  amenities?: string[];
  /** Extra gallery images in /public. The main image is /images/projects/<slug>.webp. */
  gallery?: string[];
  /**
   * Where the project is, for the India map on the homepage. Give a city from `cities` below
   * (e.g. city: "Pune"), or exact coordinates for anywhere else. Projects without either are
   * listed but not pinned.
   */
  city?: string;
  /** [latitude, longitude]. Overrides `city` for the map pin. */
  coords?: [number, number];
};

/** City centres [latitude, longitude] for map pins. Add a city here to use it in a project's `city`. */
export const cities: Record<string, [number, number]> = {
  Mumbai: [19.076, 72.8777],
  "Navi Mumbai": [19.033, 73.0297],
  Thane: [19.2183, 72.9781],
  "Vasai-Virar": [19.391, 72.8397],
  Pune: [18.5204, 73.8567],
  Nashik: [19.9975, 73.7898],
  Nagpur: [21.1458, 79.0882],
  Aurangabad: [19.8762, 75.3433],
  Goa: [15.2993, 74.124],
  Surat: [21.1702, 72.8311],
  Vadodara: [22.3072, 73.1812],
  Ahmedabad: [23.0225, 72.5714],
  Udaipur: [24.5854, 73.7125],
  Sirohi: [24.885, 72.8625],
  Jodhpur: [26.2389, 73.0243],
  Jaipur: [26.9124, 75.7873],
  Indore: [22.7196, 75.8577],
  Bhopal: [23.2599, 77.4126],
  Delhi: [28.6139, 77.209],
  Lucknow: [26.8467, 80.9462],
  Hyderabad: [17.385, 78.4867],
  Bengaluru: [12.9716, 77.5946],
  Chennai: [13.0827, 80.2707],
  Kolkata: [22.5726, 88.3639],
  Bhubaneswar: [20.2961, 85.8245],
};
/** The map position for a project, from `coords` or its `city`. */
export const projectCoords = (p: Project) => p.coords ?? (p.city ? cities[p.city] : undefined);

/** Residential projects as listed on the previous website (rathoregroup.co.in, Real estate → Residential). */
export const projects: Project[] = [
  { name: "21 Jewel", slug: "21-jewel", status: "Upcoming" },
  { name: "Township", slug: "township", status: "Upcoming" },
  { name: "Rita Palace", slug: "rita-palace", status: "Upcoming" },
  { name: "21 Square", slug: "21-square", status: "Ongoing" },
  { name: "Adhrit", slug: "adhrit", status: "Ongoing" },
  { name: "Ratan Galaxie", slug: "ratan-galaxie", status: "Completed" },
  { name: "Ratan Villa", slug: "ratan-villa", status: "Completed" },
  { name: "Ratan Paradise", slug: "ratan-paradise", status: "Completed" },
];

export const projectImages = (p: Project) => [`/images/projects/${p.slug}.webp`, ...(p.gallery ?? [])];
export const byStatus = (s: ProjectStatus) => projects.filter((p) => p.status === s);

export const statusLabel: Record<ProjectStatus, string> = {
  Ongoing: "On-going project",
  Completed: "Completed project",
  Upcoming: "Upcoming project",
};
/** Rows for a project's details grid: only fields that are actually filled in. */
export function projectFacts(p: Project) {
  return [
    { label: "Status", value: statusLabel[p.status] },
    { label: "Category", value: "Residential" },
    p.location && { label: "Location", value: p.location },
    p.timeline && { label: "Timeline", value: p.timeline },
    p.configuration && { label: "Configuration", value: p.configuration },
    { label: "Developer", value: "Rathore Group" },
  ].filter(Boolean) as { label: string; value: string }[];
}
export const statusText: Record<ProjectStatus, string> = {
  Upcoming: "This project is upcoming. Register your interest to hear first about launch details.",
  Ongoing: "This project is under construction. Contact us for availability and a site visit.",
  Completed: "This project is complete. Contact us to ask about any homes still available.",
};

/** Homepage copy. Real estate only: the group's construction work lives on the construction website. */
export const home = {
  projects: {
    eyebrow: "Our developments",
    title: ["A selection of our work.", "Your next address."],
    body: "From homes we have delivered to addresses still rising, a few of the residential projects by Rathore Group.",
    /** Slugs shown as large cards on the homepage, in this order. */
    featured: ["21-square", "adhrit", "21-jewel", "ratan-galaxie"],
  },
  story: {
    eyebrow: "About Rathore Group",
    title: ["Since 1994.", "Still building."],
    paras: [
      "Rathore Group began its journey in 1994. Built on a strong foundation of core values, i.e. Excellence, Transparency, Dynamism and Passion for serving, the group has grown multifold.",
      "The unique strength of the company lies in understanding abstract ideas & conceptualizing into a project, from the homes we have delivered to the addresses still to come.",
    ],
  },
  portfolio: {
    eyebrow: "Our portfolio",
    title: ["Every address,", "one standard."],
    body: "Completed, ongoing and upcoming residential projects by Rathore Group across India, managed from our office in Borivali West, Mumbai.",
    caption: ["Our projects", "across India"],
  },
  contact: {
    eyebrow: "Contact us",
    title: ["Let’s", "talk"],
    sub: "Find your next address.",
    body: "Visit us, call or send us a note and we’ll be in touch shortly.",
    form: {
      title: "Send us an enquiry",
      body: "Tell us what you’re looking for and we’ll match you to the right project.",
      intents: ["Buying a home", "Booking a site visit", "General enquiry"],
      consent: "I agree to be contacted by Rathore Group about my enquiry.",
      submit: "Submit enquiry",
    },
  },
  cta: {
    eyebrow: "Rathore Group Real Estate",
    title: ["Find your", "next address", "with us."],
    action: "Get in touch",
  },
};

/** Story timeline (homepage and About page): the group's beginning, then the residential portfolio by status. */
export type Chapter = {
  era: string;
  kicker: string;
  title: string;
  body: string[];
  images: string[];
  /** Label shown on the image. Defaults to "Artistic impression". */
  note?: string;
};
export const chapters: Chapter[] = [
  {
    era: "1994",
    kicker: "The foundation",
    title: "Where the journey began",
    body: ["Rathore Group began in 1994 under the motto “Embracing the Brilliance & delivering the Change”, and has since successfully implemented many projects."],
    images: ["/images/foundation.webp"],
    note: "Illustrative image",
  },
  ...(["Completed", "Ongoing", "Upcoming"] as ProjectStatus[]).map((s) => ({
    era: s,
    kicker: { Completed: "Homes delivered", Ongoing: "Rising now", Upcoming: "The next chapter" }[s],
    title: byStatus(s).map((p) => p.name).join(", "),
    body: [statusText[s]],
    images: byStatus(s).map((p) => `/images/projects/${p.slug}.webp`),
  })),
];

/** About page. Wording from rathoregroup.co.in (About Us) and the Rathore Group corporate profile. */
export const aboutPage = {
  heading: {
    label: "About Rathore Group",
    title: ["Over thirty years", "of building on a", "strong foundation."],
    description: "We have successfully implemented many projects since 1994. The unique strength of the company lies in understanding abstract ideas & conceptualizing into a project.",
  },
  mission: {
    label: "Our mission",
    title: "To serve the world with quality services.",
    body: "To be always committed to efficiency and establish strong footprints across the globe. Our objective is to serve everyone with outstanding solutions and the finest quality services.",
  },
  vision: {
    label: "Our vision",
    title: "A vision that inspires us and directs us.",
    body: "Our corporate vision is a succinct and inspiring statement of what we as an organisation intend to become and to achieve in the future. We are sure to stretch to achieve our vision, and communicate it constantly to perpetuate it in our minds.",
  },
  values: {
    eyebrow: "Why Rathore Group?",
    title: ["The values", "we build on"],
    body: "Built on a strong foundation of core values, Rathore Group has grown multifold.",
    items: ["Excellence", "Transparency", "Dynamism", "Passion for serving"],
  },
  story: {
    eyebrow: "Our story",
    title: ["From 1994", "to your next address"],
    columns: [
      {
        lead: "The journey began in 1994, when Mr. Ratan Singh M. Rathore started the group under the motto “Embracing the Brilliance & delivering the Change”.",
        body: "Rathore Group builds with professionalism, quality, trust and concern for the environment.",
      },
      {
        lead: `Our completed residential projects, ${byStatus("Completed").map((p) => p.name).join(", ")}, are homes delivered by the group.`,
        body: `Today ${byStatus("Ongoing").map((p) => p.name).join(" and ")} are under construction.`,
      },
      {
        lead: `Next come ${byStatus("Upcoming").map((p) => p.name).join(", ")}.`,
        body: "Each one begins the same way: understanding an idea and conceptualizing it into a project.",
      },
    ],
    tagline: `Since 1994 · ${projects.length} residential projects · ${byStatus("Completed").length} completed`,
    sub: "Embracing the Brilliance & delivering the Change.",
  },
  milestones: { eyebrow: "Milestones", title: ["Our journey,", `${chapters.length} chapters`] },
};
