import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    label: "Cleaning Expertise",
    skills: [
      { name: "Home Deep Cleaning", level: 5, category: "other" },
      { name: "Carpet & Upholstery Care", level: 5, category: "other" },
      { name: "Home Organisation", level: 5, category: "other" },
      { name: "Sofa Steam Cleaning", level: 4, category: "other" },
      { name: "Post-Event Cleanup", level: 4, category: "other" },
    ],
  },
  {
    label: "Business Skills",
    skills: [
      { name: "Team Management", level: 4, category: "other" },
      { name: "Customer Service", level: 5, category: "other" },
      { name: "Scheduling & Logistics", level: 4, category: "other" },
      { name: "Business Development", level: 4, category: "other" },
      { name: "Quality Control", level: 5, category: "other" },
    ],
  },
  {
    label: "Tools & Platforms",
    skills: [
      { name: "Booking Management", level: 4, category: "tool" },
      { name: "Social Media Marketing", level: 3, category: "tool" },
      { name: "Client Communication", level: 5, category: "tool" },
      { name: "Invoicing & Admin", level: 4, category: "tool" },
      { name: "Google Workspace", level: 4, category: "tool" },
    ],
  },
];
