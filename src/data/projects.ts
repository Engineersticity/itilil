import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "end-of-tenancy",
    title: "End of Tenancy",
    description:
      "Full property restore for move-in, move-out, or end-of-lease — leaving every room spotless so you get your deposit back and the next occupant walks into a fresh home.",
    tags: ["End of Tenancy"],
    subServices: ["Move In", "Move Out", "House Cleaning"],
    liveUrl: "/contact",
    featured: true,
  },
  {
    id: "upholstery",
    title: "Upholstery",
    description:
      "Professional steam and deep cleaning for all soft furnishings. We lift stains, eliminate odours, and leave carpets and sofas looking and smelling brand new.",
    tags: ["Upholstery"],
    subServices: ["Carpet Cleaning", "Sofa Cleaning", "Stain Removal"],
    liveUrl: "/contact",
    featured: true,
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    description:
      "A comprehensive organisation and intensive clean — from decluttering wardrobes to arranging clothes, ironing, shoe care, and full home organising.",
    tags: ["Deep Cleaning"],
    subServices: [
      "Declutter",
      "Clothes Arranging",
      "Ironing",
      "Shoe Cleaning",
      "Home Organising",
    ],
    liveUrl: "/contact",
    featured: false,
  },
  {
    id: "regular-cleaning",
    title: "Regular Cleaning",
    description:
      "Scheduled visits to keep your home consistently clean and tidy. Choose the frequency that fits your lifestyle — from daily to monthly.",
    tags: ["Regular Cleaning"],
    subServices: ["Daily", "Weekly", "Bi-Weekly", "Monthly Cleaning"],
    liveUrl: "/contact",
    featured: false,
  },
  {
    id: "kitchen-cleaning",
    title: "Kitchen Cleaning",
    description:
      "Thorough kitchen cleans from top to bottom — cabinets, appliances, worktops, and every surface degreased and sanitised to a spotless standard.",
    tags: ["Kitchen Cleaning"],
    subServices: [
      "Cabinets Cleaning",
      "Electronic Appliances Degreasing",
      "General Kitchen Cleaning",
    ],
    liveUrl: "/contact",
    featured: false,
  },
];
