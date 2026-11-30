export const githubUsername = "s4rvessh04";
export { CAREER_START_DATE as careerStartDate } from "./config";

export const socialLinks = [
  { title: "GitHub", link: `https://github.com/${githubUsername}`, icon: "github" },
  {
    title: "LinkedIn",
    link: "https://linkedin.com/in/sarvesh-rane-80452522a",
    icon: "linkedin",
  },
  { title: "Instagram", link: "https://www.instagram.com/sarve.ssh_/", icon: "instagram" },
  { title: "Twitter/X", link: "https://twitter.com/sarvessh_/", icon: "x" },
  { title: "Gmail", link: "mailto:sarveshrane2000.dev@gmail.com", icon: "gmail" },
];

export const projects = [
  {
    title: "RelayBox",
    github: `https://github.com/${githubUsername}/RelayBox`,
    description:
      "I built RelayBox to handle the gap between saving a change in PostgreSQL and telling Kafka about it. If delivery fails, a worker can pick up the event and try again. At 200 requests a second, processing took about 15 µs.",
    image: "/projects/relaybox.svg",
    steps: [
      { label: "Queue", detail: "PostgreSQL keeps the pending event in the outbox." },
      { label: "Claim", detail: "A Go worker locks a batch of pending rows and skips rows another worker has claimed." },
      { label: "Publish", detail: "The worker sends the event to Kafka, then marks the successful delivery in PostgreSQL." },
    ],
    stack: ["Go", "Apache Kafka", "PostgreSQL", "Redis", "Docker", "Prometheus"],
  },
  {
    title: "Loadbalancer (L4)",
    github: `https://github.com/${githubUsername}/loadbalancer-l4`,
    description:
      "I wrote a TCP proxy that takes turns sending connections to healthy servers. I tested it with 1,000 concurrent connections for ten minutes. It handled 1,185 requests a second without an error.",
    image: "/projects/loadbalancer.svg",
    steps: [
      { label: "Listen", detail: "The Go listener accepts a TCP connection on port 8080." },
      { label: "Select", detail: "The round-robin selector advances through the backend pool and skips unhealthy servers." },
      { label: "Forward", detail: "The proxy copies bytes between the client and the selected backend, in both directions." },
    ],
    stack: ["Go (Standard Library)", "TCP", "UDP"],
  },
  {
    title: "Vartalap",
    github: `https://github.com/${githubUsername}/vartalap-nextjs`,
    live: "https://vartalap-nextjs.vercel.app/",
    description:
      "Send a message in Vartalap and everyone in the room gets it in under 10 ms. I built it with Next.js and TypeScript. Pusher notifies subscribers as messages arrive, and Redis keeps the chat history.",
    image: "/projects/vartalap.svg",
    steps: [
      { label: "Validate", detail: "The Next.js handler checks the session, the chat participants and their friendship before accepting a message." },
      { label: "Notify", detail: "Pusher sends the incoming message to subscribers on the chat channel." },
      { label: "Store", detail: "Redis adds the message to the chat’s sorted set using its timestamp as the score." },
    ],
    stack: ["Next.js", "Pusher", "Redis", "TypeScript"],
  },
  {
    title: "Budgeter",
    github: `https://github.com/${githubUsername}/Budgeter_v2`,
    live: "https://budgeter-v2-1.onrender.com",
    description:
      "I wanted a straight answer to “where did my money go?” So I built an expense tracker with a React dashboard and a Django API. You can run the whole thing with one Docker command.",
    image: "/projects/budgeter.svg",
    steps: [
      { label: "Enter", detail: "The React dashboard sends the expense amount and any shared amounts to Django." },
      { label: "Validate", detail: "Django validates the request and takes the owner from the signed-in user." },
      { label: "Record", detail: "The API stores the expense and links each shared amount to its expense and borrower." },
    ],
    stack: ["React", "Django", "PostgreSQL", "Docker"],
  },
  {
    title: "Pastebin Lite",
    github: `https://github.com/${githubUsername}/pastebin-lite`,
    live: "https://pastebin-lite-six-virid.vercel.app",
    description:
      "Paste some code, choose when it expires, and share the link. I built in syntax highlighting, stored the snippets in PostgreSQL, and used Vercel’s edge network to serve them quickly.",
    image: "/projects/pastebin-lite.svg",
    steps: [
      { label: "Create", detail: "Next.js gives the paste a short ID and calculates an expiry time if you supplied a lifetime." },
      { label: "Store", detail: "PostgreSQL stores the text and its optional time and view limits. The API returns the shareable URL." },
      { label: "Read", detail: "One database update checks both limits and counts an allowed view. Expired or exhausted links return 404." },
    ],
    stack: ["Next.js", "PostgreSQL", "TypeScript"],
  },
  {
    title: "Bookmarks Lite",
    github: `https://github.com/${githubUsername}/bookmarks-lite`,
    live: "https://bookmarks-lite.vercel.app",
    description:
      "Save a bookmark on one device and it shows up on your others without a refresh. I used Google OAuth for sign-in and Supabase Row Level Security to keep each person’s bookmarks private.",
    image: "/projects/bookmarks-lite.svg",
    steps: [
      { label: "Sign in", detail: "Google OAuth establishes the Supabase session that identifies the bookmark owner." },
      { label: "Save", detail: "PostgreSQL row-level security checks that the new bookmark belongs to the signed-in user." },
      { label: "Sync", detail: "Supabase Realtime delivers the change to subscribed clients so the bookmark list updates across devices." },
    ],
    stack: ["Next.js", "PostgreSQL", "Google OAuth", "TypeScript"],
  },
];

export const experience = [
  {
    company: "Jio Platforms Ltd.",
    role: "Software Engineer I — Backend",
    period: "Dec 2023 — Present",
    location: "Navi Mumbai, Maharashtra · Full-time",
    highlights: [
      {
        outcome: "Approval time fell from two days to two hours.",
        detail: "I replaced an email chain with a Node.js service that more than 5,000 people across India now use.",
      },
      {
        outcome: "Zero recorded access violations since launch.",
        detail: "I designed the rules that govern what people can access across regions, based on their roles and attributes.",
      },
      {
        outcome: "More than 10,000 transactions a day.",
        detail: "I built a Redis-backed engine that handles that volume with response times under a second.",
      },
      {
        outcome: "More than 10,000 people use the facility assessment platform.",
        detail: "I led backend development for the platform, which is used across Jio properties.",
      },
      {
        outcome: "Slow queries went from seconds to milliseconds.",
        detail: "I added targeted database indexes for some of our slowest queries.",
      },
      {
        outcome: "Jio recognised my work with a Star Performer award.",
      },
    ],
    stack: ["Node.js", "Express", "TypeScript", "PostgreSQL", "MySQL", "Redis", "Apache Kafka", "Docker", "Kubernetes", "Azure DevOps"],
  },
];

export const skills = [
  {
    title: "Backend",
    data: [
      { title: "Node.js (Express)" },
      { title: "JavaScript (ES6+)" },
      { title: "TypeScript" },
      { title: "PostgreSQL" },
      { title: "MySQL" },
      { title: "Redis" },
      { title: "MongoDB" },
    ],
  },
  {
    title: "Infrastructure",
    data: [
      { title: "Docker" },
      { title: "Kubernetes" },
      { title: "Azure DevOps" },
      { title: "Apache Kafka" },
      { title: "Nginx" },
      { title: "CI/CD" },
    ],
  },
  {
    title: "Monitoring and access",
    data: [
      { title: "ELK Stack" },
      { title: "Grafana" },
      { title: "Prometheus" },
      { title: "OpenTelemetry" },
      { title: "JWT" },
      { title: "RBAC / ABAC" },
    ],
  },
  {
    title: "Other languages",
    data: [
      { title: "Go" },
      { title: "Python" },
      { title: "SQL" },
    ],
  },
];

export const professionalSummary = `
I like knowing what happens after I hit send. Building my own load balancer seemed like a good way to find out.

Away from the terminal, I like travelling and going to EDM festivals. Apparently my idea of taking a break from computers is listening to music made with them.
`;
