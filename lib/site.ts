// Everything personal lives here. While something is `null` it stays hidden or says "soon", so nothing links to a dead page.
type Site = {
  brand: string;
  name: string;
  intro: string;
  bugs: string[];
  email: string | null;
  resume: string | null;
  socials: { name: string; url: string | null }[];
};

export const site: Site = {
  brand: "nazifa.exe",
  name: "Nazifa",
  // Put *stars* around a few words to highlight them. Keep each highlight short.
  intro:
    "I’m 22 and I study CSE at *East Delta University.* I explore AI, automation, *agents* and *research.*",
  bugs: [
    "47 tabs open, all important",
    "Unserious, but shipping",
    "Wants to do everything. Yes, everything",
    "Car girl (can’t drive yet)",
    "Chose CSE because it looked cool",
    "New idea? Get in line",
  ],
  email: "nazifa.exe@gmail.com",
  resume: null, // put resume.pdf in /public, then write "/resume.pdf"
  socials: [
    { name: "Medium", url: "https://medium.com/@nazifaneloy25" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/nazifa-neloy" },
    { name: "GitHub", url: "https://github.com/NazifaNeloy" },
    { name: "X", url: "https://x.com/nazifaaexe" },
  ],
};
