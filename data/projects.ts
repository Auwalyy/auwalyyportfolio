export const projectFocuses = ["AI", "Web", "Mobile", "Backend"] as const;
export type ProjectFocus = (typeof projectFocuses)[number];

export type ProjectLink = { label: string; href: string; kind: "live" | "github" };

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  accent: "indigo" | "emerald" | "amber";
  featured: boolean;
  status: string;
  focus: ProjectFocus[];
  links: ProjectLink[];
  stack: string[];
  /** Verifiable facts only: counts and properties taken from the codebase or product. */
  facts: { value: string; label: string }[];
  cardHighlights: string[];
  role: { title: string; points: string[] };
  problem: string[];
  solution: string[];
  architecture: {
    overview: string;
    layers: { name: string; items: string[] }[];
  };
  decisions: { title: string; detail: string }[];
  challenges: { title: string; detail: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "kantin-kwari-digital-market",
    name: "Kantin Kwari Digital Market",
    category: "AI-Powered Marketplace",
    tagline: "Find fabric by photo in Kano's historic textile market.",
    summary:
      "A mobile marketplace for Kano's Kantin Kwari textile market. It mirrors the physical market so every storefront maps to a real location, and lets customers search fabrics by photo, negotiate prices, chat with sellers and check out across several shops at once.",
    accent: "emerald",
    featured: true,
    status: "MVP · in active development",
    focus: ["AI", "Mobile", "Backend"],
    links: [{ label: "Source on GitHub", href: "https://github.com/Auwalyy/kwari-marketplace", kind: "github" }],
    stack: [
      "TypeScript",
      "Expo",
      "React Native",
      "Express 5",
      "MongoDB",
      "Atlas Vector Search",
      "Socket.IO",
      "Zod",
      "TanStack Query",
      "Zustand",
      "Paystack",
      "Flutterwave",
      "Vitest",
    ],
    facts: [
      { value: "91", label: "Expo Router screens" },
      { value: "66", label: "API integration tests" },
      { value: "6", label: "User roles" },
      { value: "2", label: "Payment providers" },
    ],
    cardHighlights: [
      "Visual fabric search with image embeddings and Atlas Vector Search",
      "Multi-seller checkout, price negotiation and real-time chat",
      "Verified payment webhooks and rotating JWT refresh tokens",
    ],
    role: {
      title: "Product, architecture, backend and mobile",
      points: [
        "Designed the domain model, API and data layer, and built the Express 5 backend.",
        "Built the 91-screen Expo mobile app with role-aware navigation.",
        "Designed and implemented the visual search pipeline, payments, real-time chat and access control.",
        "Wrote the integration test suite and the setup, payments, deployment and real-time documentation.",
      ],
    },
    problem: [
      "Kantin Kwari is a large, dense textile market in Kano. Buyers often know what a fabric looks like but not what it is called, which shop stocks it, or where that shop sits inside the market.",
      "Sellers rely on walk-in traffic and phone calls. Prices are negotiated in person, wholesale and retail prices differ, and there is no shared catalogue across the market's many shops.",
      "Any digital product has to respect how the market actually works: shops sit inside houses, houses inside sections, and trust depends on knowing exactly who you are buying from.",
    ],
    solution: [
      "The app models the physical market (Market → Section → House → Shop), so every storefront is tied to its real location and verified through the people who manage it.",
      "Customers can photograph a fabric and find visually similar products across shops, compare retail and wholesale prices, chat and negotiate with sellers, and order for pickup or delivery.",
      "Sellers manage products, inventory, orders and quotations from the same app, with granular permissions for shop workers.",
    ],
    architecture: {
      overview:
        "A TypeScript monorepo with three packages: an Expo mobile app, an Express + Socket.IO modular monolith, and a shared package of domain constants, Zod schemas and DTO types used by both sides.",
      layers: [
        {
          name: "Mobile — apps/mobile",
          items: [
            "Expo Router (91 screens) with React Native and TypeScript",
            "TanStack Query for server state, Zustand for client state",
            "React Hook Form + shared Zod schemas",
            "Socket.IO client, push notifications",
          ],
        },
        {
          name: "API — apps/api",
          items: [
            "Express 5 modular monolith: auth, catalogue, search, visual search, orders, payments, chats, moderation, admin",
            "Socket.IO with per-event room authorisation",
            "MongoDB-backed job queue for embeddings and scheduled sweeps",
            "OpenAPI / Swagger documentation",
          ],
        },
        {
          name: "Data & AI",
          items: [
            "MongoDB with Mongoose and transactions",
            "Provider-independent image embedding interface",
            "Atlas $vectorSearch, with a bounded exhaustive fallback",
            "Audit log for auth, membership, payment and admin events",
          ],
        },
        {
          name: "Shared — packages/shared",
          items: ["Domain constants and money helpers", "Zod schemas and DTO types", "No backend-only dependencies"],
        },
      ],
    },
    decisions: [
      {
        title: "Authorisation lives on the server",
        detail:
          "Every request re-loads the user and session, so suspensions and logouts apply immediately. Shop, house and market actions are checked against memberships and permissions. Nothing the client sends about roles, prices, totals, stock or payment status is trusted.",
      },
      {
        title: "Money as integer kobo, with price snapshots",
        detail:
          "Amounts are stored as integers to avoid floating-point errors. Order items snapshot their price, and stock is reserved with guarded atomic decrements so items can't be oversold and are released exactly once on cancellation.",
      },
      {
        title: "Only verified payments mark an order paid",
        detail:
          "Paystack and Flutterwave payments are confirmed through provider verification plus signed, de-duplicated webhooks. Cash and bank transfers use a separate seller-confirmed status, so the two are never confused.",
      },
      {
        title: "Embeddings behind an interface",
        detail:
          "Visual search depends on an embedding interface rather than one vendor. Embeddings are generated in background jobs, and results are ranked with honest similarity bands instead of always returning a 'match'.",
      },
      {
        title: "Multi-seller checkout that is safe to retry",
        detail:
          "A checkout creates one order per seller under a single checkout record and is idempotent per key, so a retried request on a weak connection never creates duplicate orders.",
      },
      {
        title: "Rotating refresh tokens with reuse detection",
        detail:
          "Short-lived JWT access tokens are paired with rotating refresh tokens. Reusing an old refresh token is treated as theft and revokes the session. Passwords are hashed with Argon2id.",
      },
    ],
    challenges: [
      {
        title: "Modelling a real market",
        detail:
          "Six roles (administrator, market manager, house head, shop owner, shop worker and customer) overlap, and one account can hold several. Invitation codes are stored as HMACs, redeemed atomically inside a transaction, and rate-limited against brute force.",
      },
      {
        title: "Reliable real-time chat",
        detail:
          "Messages are persisted before they are broadcast, room joins are authorised for every event, sends are idempotent via a client message ID, and clients re-fetch after reconnecting so nothing is lost on flaky networks.",
      },
      {
        title: "Testing the risky paths",
        detail:
          "66 integration tests run against an in-memory MongoDB replica set, covering auth, the market hierarchy, invitations, visual search, commerce, payments, sockets and moderation.",
      },
    ],
    note: "Payments are tested against a mock gateway; provider test-mode runs and on-device testing are the next milestones. The repository's README tracks the status of each feature.",
  },
  {
    slug: "riderr",
    name: "Riderr",
    category: "Logistics Technology Platform",
    tagline: "Fast, reliable deliveries connecting customers, riders and logistics companies.",
    summary:
      "A logistics platform connecting customers, businesses, independent riders and logistics companies. I work across the backend, the web apps for each type of user, and the path from product to real users.",
    accent: "indigo",
    featured: true,
    status: "Live · riderr.ng",
    focus: ["Web", "Backend", "Mobile"],
    links: [{ label: "Visit riderr.ng", href: "https://riderr.ng", kind: "live" }],
    stack: ["Node.js", "Express", "MongoDB", "Next.js", "TypeScript", "React Native"],
    facts: [
      { value: "4", label: "Role-specific experiences" },
      { value: "Web + Mobile", label: "Platforms" },
      { value: "Live", label: "In production" },
    ],
    cardHighlights: [
      "Node.js, Express and MongoDB backend",
      "Next.js apps for customers, riders, companies and admins",
      "Real-user testing, partner onboarding and app store submissions",
    ],
    role: {
      title: "Full-Stack Developer",
      points: [
        "Backend development with Node.js, Express and MongoDB.",
        "Next.js web applications for customer, rider, company and admin experiences.",
        "Product workflows and operational systems.",
        "Real-user testing and partner onboarding.",
        "Mobile app development collaboration and app store submissions.",
      ],
    },
    problem: [
      "Sending a package across a Nigerian city often means calling around for a rider, agreeing a price informally and hoping for updates.",
      "Customers want predictable pricing and visibility. Independent riders want steady work. Logistics companies need to manage their riders and see how deliveries are going. Each group has different needs.",
    ],
    solution: [
      "Riderr brings all four groups onto one platform. Customers request a delivery, get matched with a nearby verified rider and track it until it's completed.",
      "Logistics companies get a partner dashboard to manage riders, and the admin team gets the tools to run day-to-day operations.",
    ],
    architecture: {
      overview:
        "One backend serves several role-specific clients, so business rules live in one place while each audience gets an interface built for how they work.",
      layers: [
        {
          name: "Clients",
          items: ["Customer web app", "Rider and logistics-company experiences", "Admin operations console", "Mobile apps"],
        },
        {
          name: "API",
          items: ["Node.js + Express REST API", "Role-based access for each user type", "Delivery lifecycle and operational workflows"],
        },
        {
          name: "Data",
          items: ["MongoDB for users, riders, companies and deliveries"],
        },
      ],
    },
    decisions: [
      {
        title: "One API, role-specific frontends",
        detail:
          "Customers, riders, companies and admins share one backend but get separate experiences. Rules such as pricing, assignment and status changes are enforced once on the server instead of being repeated in each client.",
      },
      {
        title: "Model the delivery as a lifecycle",
        detail:
          "A delivery moves through clear stages: requested, matched, picked up, delivered and completed. Explicit states make tracking, support and reporting straightforward.",
      },
      {
        title: "Put it in front of real users early",
        detail:
          "Real-user testing and hands-on partner onboarding showed how riders and companies actually work, which shaped the workflows more than assumptions would have.",
      },
    ],
    challenges: [
      {
        title: "Four audiences, one product",
        detail:
          "Riders on the move, operations staff at a desk and customers sending a package once all need different interfaces. Keeping each focused while sharing one data model took deliberate design.",
      },
      {
        title: "From code to app stores",
        detail:
          "Shipping mobile apps meant meeting store review requirements as well as building features, so releases had to be planned with submission time in mind.",
      },
    ],
  },
  {
    slug: "travelops",
    name: "TravelOps",
    category: "Travel Operations Management Software",
    tagline: "Run a travel agency without losing track of the money.",
    summary:
      "A web-based management platform for travel, Hajj, Umrah and visa agencies, covering customers, bookings, payments and day-to-day travel operations.",
    accent: "amber",
    featured: true,
    status: "Live · travelops.ng",
    focus: ["Web", "Backend"],
    links: [{ label: "Visit travelops.ng", href: "https://travelops.ng", kind: "live" }],
    stack: ["Next.js", "Node.js", "Express", "TypeScript", "MongoDB", "Turborepo"],
    facts: [
      { value: "Turborepo", label: "TypeScript monorepo" },
      { value: "Hajj · Umrah · Visa", label: "Agency workflows" },
      { value: "Live", label: "In production" },
    ],
    cardHighlights: [
      "Customer management, bookings and payment workflows",
      "Visa processing, packages and group travel operations",
      "TypeScript Turborepo monorepo with Next.js and Express",
    ],
    role: {
      title: "Full-Stack Engineer",
      points: [
        "Built the Next.js web application and the Node.js / Express API in TypeScript.",
        "Modelled customers, bookings, payments and travel operations in MongoDB.",
        "Organised the codebase as a Turborepo monorepo with shared types.",
      ],
    },
    problem: [
      "Travel, Hajj, Umrah and visa agencies juggle customers, families and groups, visa applications, package seats and many partial payments.",
      "This work often lives in spreadsheets, notebooks and chat threads, which makes it easy to lose track of who has paid, which visas are pending and how many seats are left.",
    ],
    solution: [
      "TravelOps gives agencies one system for customers, bookings and payments, alongside the operational work: visa workflow, families and groups, packages with seat control, and reporting.",
      "Every payment is recorded against the booking it belongs to, so balances and reports come from the same data the team works with every day.",
    ],
    architecture: {
      overview:
        "A Turborepo monorepo containing the Next.js frontend and the Express API, sharing TypeScript types so the contract between them is checked at build time.",
      layers: [
        { name: "Web — Next.js", items: ["Agency dashboard", "Customer, booking and payment screens", "Operations views for visas, packages and groups"] },
        { name: "API — Node.js + Express", items: ["REST endpoints in TypeScript", "Role-based access for agency staff", "Booking and payment workflows"] },
        { name: "Data — MongoDB", items: ["Customers, families and groups", "Bookings, packages and payments"] },
      ],
    },
    decisions: [
      {
        title: "Monorepo with shared types",
        detail:
          "Keeping the frontend and API in one Turborepo with shared TypeScript types means a change to a data shape fails the build instead of failing in production.",
      },
      {
        title: "Treat money as a ledger",
        detail:
          "Agencies take deposits and instalments over weeks. Recording each payment against its booking, instead of overwriting a balance, makes the books auditable and reports trustworthy.",
      },
      {
        title: "Design around agency workflows",
        detail:
          "Hajj, Umrah and visa processing have their own stages and documents. The product follows those workflows rather than forcing agencies into a generic CRM.",
      },
    ],
    challenges: [
      {
        title: "Groups, families and individuals",
        detail:
          "One booking can cover a whole family or group, while visas and documents are per person. The data model has to handle both without duplication.",
      },
      {
        title: "Software for non-technical teams",
        detail:
          "Agency staff need to get set up and productive quickly, so onboarding and everyday screens favour clarity over density.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
