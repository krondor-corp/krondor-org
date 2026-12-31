// Single source of truth for the product's name and details. The name may
// change: rename it here and everything (page, metadata, OG tags) follows.
export const site = {
  name: "texvn",
  // The name is τεχνη written in Latin look-alikes: τ ε χ ν η → t e x v n.
  greek: "τεχνη",
  pronounced: "tech•ne",
  gloss: "craft; the knowledge of how to make and do things well.",
  tagline: "Tasks and context for people and their agents",
  description:
    "Write issues, and agents pick them up: each run works in a Linux machine of its own and opens a pull request for you to review.",
  email: "hello@krondor.org",
  url: "https://texvn.sh",
  company: { name: "Krondor Corp", url: "https://krondor.org" },
};

export const contactHref = `mailto:${site.email}?subject=${encodeURIComponent(
  `Setting up ${site.name}`,
)}`;
