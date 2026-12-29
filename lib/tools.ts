// The folders in the "free tools" stack, from back to front.
// Add `href` when a tool is ready and "coming soon" turns into a link.
export type Tool = {
  name: string;
  what: string;
  sticker: "list" | "book" | "flower" | "game" | "robot" | "grave";
  href?: string;
};

export const tools: Tool[] = [
  { name: "Notion template", what: "One place for your semester.", sticker: "list" },
  { name: "Beginner CS guide", what: "What to learn first, and what can wait.", sticker: "book" },
  { name: "Vision board generator", what: "Your year on one wallpaper.", sticker: "flower" },
  { name: "Project Graveyard", what: "Dead projects, and what each one taught me.", sticker: "grave" },
  { name: "CS Character Card", what: "Take the quiz, get your card.", sticker: "game" },
  { name: "Trick the Bot", what: "It has a secret. Get it out.", sticker: "robot" },
];
