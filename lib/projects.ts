// A folder with no projects shows as "coming soon". Add a project to its list to open it.
export type Project = {
  name: string;
  what: string;
  madeWith: string[];
  note?: string;
  live?: string;
  code?: string;
};

export type Folder = { name: string; colour: string; projects: Project[] };

const github = (repo: string) => `https://github.com/NazifaNeloy/${repo}`;

export const folders: Folder[] = [
  {
    name: "ML",
    colour: "bg-pink",
    projects: [
      {
        name: "Aerosol",
        what: "Forecasts weekly dengue cases and a risk level for 60 city wards in Bangladesh, two to four weeks ahead.",
        madeWith: ["Python", "scikit-learn"],
        note: "Team project. The live site can take a minute or two to wake up.",
        live: "https://aerosol-all-1.onrender.com/",
        code: github("aerosol"),
      },
    ],
  },
  { name: "AI Automation", colour: "bg-orange", projects: [] },
  { name: "Agents", colour: "bg-violet", projects: [] },
  { name: "Research", colour: "bg-teal", projects: [] },
  {
    name: "Full stack",
    colour: "bg-butter",
    projects: [
      {
        name: "GymBuddy",
        what: "A workout logger for gym beginners and students that keeps working without a connection.",
        madeWith: ["React Native", "Expo", "Supabase"],
        note: "Course project.",
        live: "https://gymbuddy-mocha.vercel.app",
        code: github("GymBuddy"),
      },
      {
        name: "Farmix",
        what: "Weather advice and crop alerts in Bangla, to help farmers lose less after the harvest.",
        madeWith: ["React", "Firebase"],
        live: "https://farmix-59170.web.app/",
        code: github("Farmix_project"),
      },
    ],
  },
  {
    name: "IoT",
    colour: "bg-sky",
    projects: [
      {
        name: "Flood early warning",
        what: "Senses rain and rising water, then sends an alert to your phone. A classroom prototype, not a certified warning system.",
        madeWith: ["ESP32", "C++", "Blynk"],
        note: "Course project.",
        code: github("Rainfall-and-River-Water-Level-Early-Warning-System"),
      },
    ],
  },
];
