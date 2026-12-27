// ===========================
// SKILLS DATA
// ===========================
const SKILLS = {
  languages: [
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg" },
    { name: "Python",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-plain.svg" },
    { name: "HTML5",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-plain.svg" },
    { name: "CSS3",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-plain.svg" },
  ],
  frameworks: [
    { name: "Discord.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/discordjs/discordjs-plain.svg" },
    { name: "Supabase",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
  ],
  tools: [
    { name: "VS Code",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
    { name: "GitHub",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
    { name: "Cloudflare", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg" },
    // WinSCP non ha icona su devicons, usiamo un emoji
    { name: "WinSCP",     icon: null, emoji: "🔐" },
  ],
};

// ===========================
// PROJECTS DATA
// Aggiungi/modifica i tuoi progetti qui!
// ===========================
const PROJECTS = [
  {
    name: "AriaBrowser",
    tag: "Search",
    description: "My first project. Here, using search APIs, I built my own engine from scratch. I couldn't have done it without the help of my collaborators.",
    logo: null,           // Metti il path dell'immagine oppure null
    emoji: "🌐",          // Emoji di fallback se non c'è logo
    url: "https://ariabrowser.com",
    tech: ["Api"],
  },
  {
    name: "PetrarcaWS",
    tag: "Workspace",
    description: "My second project! This is a student-friendly workspace! Easy for everyone to use.",
    logo: null,           // Metti il path dell'immagine oppure null
    emoji: "🎀",          // Emoji di fallback se non c'è logo
    url: "https://petrarca.qzz.io",
    tech: ["HTML"],
  },
  // -- DUPLICA QUESTO BLOCCO PER AGGIUNGERE ALTRI PROGETTI --
  // {
  //   name: "Nome Progetto",
  //   tag: "Tag",
  //   description: "Descrizione...",
  //   logo: "/path/to/logo.png",
  //   emoji: "✨",
  //   url: "https://...",
  //   tech: ["React", "Supabase"],
  // },
];
