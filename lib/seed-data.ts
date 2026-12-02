import type { ProfileRecord } from "./types";

type SeedProfile = Omit<ProfileRecord, "id" | "userId" | "searchText" | "createdAt" | "updatedAt"> & {
  email: string;
  name: string;
};

function slugify(input: string) {
  return input.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

const base = (p: SeedProfile): SeedProfile => p;

export const seedProfiles: SeedProfile[] = [
  base({
    email: "demo@buildemics.local", name: "Adarsh J",
    slug: "adarsh-j", fullName: "Adarsh J", headline: "Student researcher building climate-resilient cities",
    location: "Hyderabad, India", school: "Hyderabad Public School", grade: "Grade 12",
    bio: "Adarsh is a grade 12 student interested in the intersection of urban design, climate data, and public policy. He leads a small research group studying how Indian cities can use open data to prepare for extreme heat, and has built a prototype dashboard that maps heat-vulnerable neighbourhoods. He enjoys turning messy public datasets into clear stories that communities and local officials can act on.",
    researchSummary: "Urban heat islands, open civic data, and climate adaptation in Indian cities. Currently studying the relationship between tree cover, built density, and surface temperature across Hyderabad wards.",
    links: { linkedin: "https://www.linkedin.com/in/example-adarsh", github: "https://github.com/example-adarsh", website: "https://example.com/adarsh", scholar: "", other: "" },
    skills: ["Python", "Data Analysis", "GIS", "Climate Research", "Public Policy", "Data Visualisation"],
    projects: [
      { title: "Heat Safe Hyderabad", description: "An open dashboard combining satellite surface-temperature data with ward-level tree cover to identify heat-vulnerable neighbourhoods.", link: "https://example.com/heat-safe", tags: ["Climate", "Maps", "Python"] },
      { title: "Cool Routes", description: "A walking-route prototype that suggests cooler streets during summer afternoons using shade and temperature data.", link: "", tags: ["Urban Design", "Prototype"] },
    ],
    research: [
      { title: "Tree cover and surface temperature in Hyderabad wards", summary: "A preliminary analysis of 30 wards finding that a 10% increase in tree cover is associated with a measurable drop in afternoon surface temperature.", year: "2026", link: "" },
    ],
    activities: [{ title: "Climate Club lead", description: "Runs a weekly student reading group on climate adaptation and urban planning." }],
    avatarHue: 262, featured: true, consentGiven: true, consentAt: "2026-11-01T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-11-01T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-11-01T10:03:00.000Z",
  }),
  base({
    email: "ananya@buildemics.local", name: "Ananya Rao",
    slug: "ananya-rao", fullName: "Ananya Rao", headline: "Computational biology researcher exploring protein folding",
    location: "Bengaluru, India", school: "National Public School", grade: "Grade 11",
    bio: "Ananya is a high school researcher fascinated by how small changes in protein structure can have large effects on human health. She taught herself the basics of molecular visualisation and machine learning, and now works on a student-led project that compares predicted protein structures with experimentally known folds. She is especially interested in making computational biology more accessible to students without lab access.",
    researchSummary: "Protein structure prediction, molecular visualisation, and accessible computational biology education. Exploring how open-source folding tools can support student research.",
    links: { linkedin: "https://www.linkedin.com/in/example-ananya", github: "https://github.com/example-ananya", website: "", scholar: "", other: "" },
    skills: ["Python", "Machine Learning", "Biochemistry", "Molecular Visualisation", "Scientific Writing", "Statistics"],
    projects: [
      { title: "FoldCompare", description: "A notebook that compares predicted protein structures against experimentally resolved folds and highlights regions of uncertainty.", link: "https://example.com/foldcompare", tags: ["Biology", "ML", "Open Source"] },
    ],
    research: [
      { title: "Confidence patterns in student-accessible protein folding", summary: "A small benchmark of open folding tools on 20 proteins, documenting where predicted confidence drops and what that means for student projects.", year: "2026", link: "" },
    ],
    activities: [{ title: "Bioinformatics study circle", description: "Co-founded a student study circle that meets twice a month." }],
    avatarHue: 285, featured: true, consentGiven: true, consentAt: "2026-10-22T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-10-22T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-10-22T10:03:00.000Z",
  }),
  base({
    email: "ishaan@buildemics.local", name: "Ishaan Mehta",
    slug: "ishaan-mehta", fullName: "Ishaan Mehta", headline: "Materials researcher working on low-cost water filters",
    location: "Pune, India", school: "The Orchid School", grade: "Grade 12",
    bio: "Ishaan is a student inventor interested in low-cost materials for environmental health. After testing several locally available biochars, he built a small water-filter prototype and measured its ability to reduce turbidity and selected contaminants. He enjoys the iterative nature of lab work and wants to make low-cost environmental testing more reproducible for student researchers.",
    researchSummary: "Low-cost adsorbent materials, water quality, and reproducible student-led environmental testing. Current work focuses on biochar filter performance and honest reporting of uncertainty.",
    links: { linkedin: "https://www.linkedin.com/in/example-ishaan", github: "https://github.com/example-ishaan", website: "", scholar: "", other: "" },
    skills: ["Chemistry", "Materials Science", "Experimental Design", "Arduino", "Data Analysis", "Science Communication"],
    projects: [
      { title: "Biochar filter bench", description: "A low-cost test rig for comparing biochar filters using turbidity, flow rate, and simple colorimetric assays.", link: "", tags: ["Water", "Materials", "Hardware"] },
    ],
    research: [
      { title: "Comparing locally sourced biochars for turbidity reduction", summary: "A controlled comparison of three biochar sources, with replicated trials and a discussion of limitations in a school lab setting.", year: "2025", link: "" },
    ],
    activities: [{ title: "Maker lab volunteer", description: "Helps younger students build sensors and run their first experiments." }],
    avatarHue: 232, featured: true, consentGiven: true, consentAt: "2026-10-15T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-10-15T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-10-15T10:03:00.000Z",
  }),
  base({
    email: "meera@buildemics.local", name: "Meera Krishnan",
    slug: "meera-krishnan", fullName: "Meera Krishnan", headline: "Linguistics researcher documenting endangered dialects",
    location: "Kochi, India", school: "Rajagiri Public School", grade: "Grade 11",
    bio: "Meera is a student linguist documenting words, stories, and pronunciations from older speakers in her community. She combines careful field notes with audio recording and a searchable digital archive, and is learning how to handle consent and attribution responsibly. Her larger goal is to make language preservation feel like a living, collaborative practice rather than a static museum exhibit.",
    researchSummary: "Language documentation, community consent, and digital archiving. Building a small, ethically sourced archive of regional vocabulary and oral histories.",
    links: { linkedin: "https://www.linkedin.com/in/example-meera", github: "", website: "https://example.com/meera", scholar: "", other: "" },
    skills: ["Linguistics", "Field Research", "Audio Editing", "Interviewing", "Archiving", "Malayalam"],
    projects: [
      { title: "Living Words archive", description: "A consent-first oral history archive with audio clips, transcriptions, and speaker-approved metadata.", link: "https://example.com/living-words", tags: ["Linguistics", "Archive", "Ethics"] },
    ],
    research: [
      { title: "Consent-first language documentation in coastal Kerala", summary: "A methods reflection on recording local vocabulary with clear consent, attribution, and withdrawal options for speakers.", year: "2026", link: "" },
    ],
    activities: [{ title: "Community oral history circle", description: "Organises intergenerational storytelling sessions with local elders." }],
    avatarHue: 305, featured: true, consentGiven: true, consentAt: "2026-10-10T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-10-10T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-10-10T10:03:00.000Z",
  }),
  base({
    email: "kabir@buildemics.local", name: "Kabir Sethi",
    slug: "kabir-sethi", fullName: "Kabir Sethi", headline: "Astronomy researcher analysing variable star light curves",
    location: "New Delhi, India", school: "Sanskriti School", grade: "Grade 12",
    bio: "Kabir is an astronomy student who spends his evenings reducing photometry data from small telescopes. He is studying variable stars and learning how to separate real signals from noise in crowded fields. He also builds simple tools that help other students inspect light curves without needing specialised software.",
    researchSummary: "Variable stars, time-series photometry, and open tools for student astronomy. Current project focuses on period recovery from noisy light curves.",
    links: { linkedin: "https://www.linkedin.com/in/example-kabir", github: "https://github.com/example-kabir", website: "", scholar: "", other: "" },
    skills: ["Python", "Astronomy", "Data Analysis", "Signal Processing", "Scientific Writing", "Telescope Operation"],
    projects: [
      { title: "LightCurve Lab", description: "A small web tool for loading, cleaning, and period-searching variable star light curves.", link: "https://example.com/lightcurve-lab", tags: ["Astronomy", "Python", "Open Source"] },
    ],
    research: [
      { title: "Recovering periods from sparse variable star observations", summary: "A comparison of period-finding methods on simulated sparse observations, with notes on false positives in student datasets.", year: "2026", link: "" },
    ],
    activities: [{ title: "Astronomy club coordinator", description: "Runs monthly observing nights and data-reduction workshops." }],
    avatarHue: 248, featured: true, consentGiven: true, consentAt: "2026-09-28T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-09-28T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-09-28T10:03:00.000Z",
  }),
  base({
    email: "riya@buildemics.local", name: "Riya Shah",
    slug: "riya-shah", fullName: "Riya Shah", headline: "Product-minded builder creating tools for student wellbeing",
    location: "Ahmedabad, India", school: "Ahmedabad International School", grade: "Grade 11",
    bio: "Riya is a student designer and developer interested in mental health, habit design, and accessible digital products. She has shipped several small apps with her friends and is currently exploring how gentle nudges and privacy-first design can help students build better routines without adding pressure.",
    researchSummary: "Human-centred design, student wellbeing, and privacy-first product patterns. Interested in measuring whether small interface choices reduce anxiety rather than increase engagement.",
    links: { linkedin: "https://www.linkedin.com/in/example-riya", github: "https://github.com/example-riya", website: "https://example.com/riya", scholar: "", other: "" },
    skills: ["Figma", "React", "TypeScript", "User Research", "Product Design", "Accessibility"],
    projects: [
      { title: "Quietly", description: "A privacy-first routine app that helps students plan focus blocks without streak pressure or public metrics.", link: "https://example.com/quietly", tags: ["Wellbeing", "React", "Design"] },
      { title: "Study Map", description: "A collaborative map of quiet study spaces near schools, built with student-contributed accessibility notes.", link: "", tags: ["Maps", "Community"] },
    ],
    research: [], activities: [{ title: "Design for Good club", description: "Facilitates design sprints for local non-profits." }],
    avatarHue: 318, featured: false, consentGiven: true, consentAt: "2026-09-20T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-09-20T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-09-20T10:03:00.000Z",
  }),
  base({
    email: "dev@buildemics.local", name: "Dev Patel",
    slug: "dev-patel", fullName: "Dev Patel", headline: "Robotics builder making affordable assistive devices",
    location: "Surat, India", school: "Fountainhead School", grade: "Grade 12",
    bio: "Dev is a robotics student who likes building things that solve small, concrete problems. His current focus is a low-cost assistive grabber for people with limited grip strength, designed with feedback from a local physiotherapy centre. He is learning to balance ambitious prototypes with careful testing and repairability.",
    researchSummary: "Assistive robotics, low-cost fabrication, and user-centred prototyping. Current work evaluates grip force, usability, and repair access for a student-built assistive device.",
    links: { linkedin: "https://www.linkedin.com/in/example-dev", github: "https://github.com/example-dev", website: "", scholar: "", other: "" },
    skills: ["Arduino", "CAD", "3D Printing", "Robotics", "Electronics", "User Testing"],
    projects: [
      { title: "GripEase", description: "A 3D-printed assistive grabber with adjustable grip force, designed for low-cost local manufacturing.", link: "", tags: ["Assistive Tech", "Robotics", "CAD"] },
    ],
    research: [], activities: [{ title: "Robotics lab mentor", description: "Mentors middle-school teams on safe prototyping." }],
    avatarHue: 205, featured: false, consentGiven: true, consentAt: "2026-09-18T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-09-18T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-09-18T10:03:00.000Z",
  }),
  base({
    email: "sara@buildemics.local", name: "Sara Fernandes",
    slug: "sara-fernandes", fullName: "Sara Fernandes", headline: "Economics student studying digital payments in small towns",
    location: "Goa, India", school: "Sharada Mandir School", grade: "Grade 11",
    bio: "Sara is a student economist curious about how digital infrastructure changes everyday life outside big cities. She conducts short interviews with shopkeepers and family members, then turns her notes into simple data stories. She cares about presenting uncertainty honestly and avoiding claims that go beyond her sample.",
    researchSummary: "Digital payments, financial inclusion, and qualitative research methods. Exploring trust and adoption patterns among small merchants.",
    links: { linkedin: "https://www.linkedin.com/in/example-sara", github: "", website: "", scholar: "", other: "" },
    skills: ["Economics", "Interviewing", "Excel", "Data Storytelling", "Survey Design", "Writing"],
    projects: [
      { title: "Small Town Payments", description: "A qualitative study of 25 small merchants and their reasons for adopting or avoiding digital payments.", link: "", tags: ["Economics", "Research", "Fintech"] },
    ],
    research: [
      { title: "Trust and digital payments among small merchants", summary: "Preliminary themes from 25 interviews, including fee confusion, cash-flow timing, and peer influence.", year: "2026", link: "" },
    ],
    activities: [{ title: "Debate and policy club", description: "Organises monthly policy debates with local college students." }],
    avatarHue: 340, featured: false, consentGiven: true, consentAt: "2026-09-12T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-09-12T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-09-12T10:03:00.000Z",
  }),
  base({
    email: "arjun@buildemics.local", name: "Arjun Nair",
    slug: "arjun-nair", fullName: "Arjun Nair", headline: "Game developer exploring narrative systems and accessible play",
    location: "Thiruvananthapuram, India", school: "Loyola School", grade: "Grade 12",
    bio: "Arjun is a student game developer interested in narrative design, accessibility, and the small details that make interactive stories feel human. He builds short games in Godot and writes about how interface choices shape player empathy. He is currently prototyping a dialogue system that supports multiple reading modes without sacrificing pacing.",
    researchSummary: "Narrative systems, game accessibility, and player empathy. Current project explores how adjustable reading modes affect comprehension and immersion.",
    links: { linkedin: "https://www.linkedin.com/in/example-arjun", github: "https://github.com/example-arjun", website: "https://example.com/arjun", scholar: "", other: "" },
    skills: ["Godot", "GDScript", "Narrative Design", "Accessibility", "Game Design", "Writing"],
    projects: [
      { title: "The Last Bus", description: "A short narrative game about a late-night bus ride, built with branching dialogue and multiple accessibility options.", link: "https://example.com/last-bus", tags: ["Games", "Narrative", "Accessibility"] },
    ],
    research: [], activities: [{ title: "Indie game jam organiser", description: "Coordinates a student game jam with accessibility-focused themes." }],
    avatarHue: 220, featured: false, consentGiven: true, consentAt: "2026-09-05T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-09-05T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-09-05T10:03:00.000Z",
  }),
  base({
    email: "tara@buildemics.local", name: "Tara Iyer",
    slug: "tara-iyer", fullName: "Tara Iyer", headline: "Public health researcher focused on adolescent sleep",
    location: "Chennai, India", school: "Chettinad Vidyashram", grade: "Grade 11",
    bio: "Tara is a student public health researcher interested in adolescent sleep, screen habits, and school start times. She designed a small anonymous survey and is learning how to analyse the results without overstating what a school sample can tell us. She hopes the project will help students and teachers talk about rest as part of academic wellbeing.",
    researchSummary: "Adolescent sleep, screen habits, and school health policy. Current project examines self-reported sleep timing and perceived academic pressure.",
    links: { linkedin: "https://www.linkedin.com/in/example-tara", github: "", website: "", scholar: "", other: "" },
    skills: ["Public Health", "Survey Design", "Statistics", "R", "Science Communication", "Literature Review"],
    projects: [
      { title: "Sleep Signals", description: "An anonymous school survey and visual report on sleep timing, screen use, and perceived academic pressure.", link: "", tags: ["Health", "Survey", "Data"] },
    ],
    research: [
      { title: "Sleep timing and academic pressure in a school sample", summary: "A descriptive analysis of 180 anonymous responses, with limitations and next-step recommendations for the school.", year: "2026", link: "" },
    ],
    activities: [{ title: "Health literacy workshop", description: "Runs workshops on sleep and stress for younger students." }],
    avatarHue: 270, featured: false, consentGiven: true, consentAt: "2026-08-30T10:00:00.000Z", consentVersion: "v1", guardianAttested: true,
    visibility: { email: false, location: true, school: true, links: true }, published: true, publishedAt: "2026-08-30T10:05:00.000Z",
    aiModel: "openai/gpt-4o-mini", aiGeneratedAt: "2026-08-30T10:03:00.000Z",
  }),
];

export function seedSlug(name: string) {
  return slugify(name);
}
