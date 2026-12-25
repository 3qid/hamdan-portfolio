export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  featured: true;
  liveUrl: string;
  repoUrl: string;
  screenshot: string;
  role: string;
  stack: string[];
  problem: string;
  built: string[];
  architecture: { label: string; detail: string }[];
  testingAndSecurity: string[];
  limitations: string[];
};

export type MoreWork = {
  title: string;
  blurb: string;
  liveUrl?: string;
  repoUrl?: string;
  screenshot?: string;
  tag: string;
};

export const identity = {
  name: "Hamdan Anwar ALSABAHI",
  role: "Full-Stack Web Developer",
  location: "Dubai, UAE",
  email: "hamdanalsbahy@gmail.com",
  github: "https://github.com/3qid",
};

export const featuredProjects: CaseStudy[] = [
  {
    slug: "larnce-store",
    title: "Larnce Store",
    tagline:
      "Full-store e-commerce on Next.js and PostgreSQL: persistent carts, Stripe checkout with webhook fulfillment, role-gated admin CRUD, and transactional competition joining.",
    featured: true,
    liveUrl: "https://larnce-store.vercel.app",
    repoUrl: "https://github.com/3qid/larnce-store",
    screenshot: "/screenshots/larnce-store.webp",
    role: "Solo implementation",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "PostgreSQL",
      "Prisma 6",
      "NextAuth v5",
      "Stripe",
      "Nodemailer",
    ],
    problem:
      "A storefront that needs real server-side state: carts that survive reloads, paid orders that update stock exactly once, account verification, and admin-managed catalog and competitions.",
    built: [
      "Storefront pages for featured products, categories, product listing and detail (`src/app/page.tsx`, `src/app/(store)/products/**`).",
      "Database-backed cart and order history APIs (`src/app/api/cart/route.ts:6-100`, `src/app/api/orders/route.ts:5-42`).",
      "Stripe Checkout session creation and webhook fulfillment: marks orders paid, decrements stock and clears the cart (`src/app/api/checkout/route.ts:10-118`, `src/app/api/webhooks/stripe/route.ts:28-97`).",
      "Credentials auth with bcrypt + JWT sessions, email verification, forgot/reset password (`src/auth.ts:1-78`, `src/app/api/register/route.ts:7-115`, `src/lib/mail.ts:1-35`).",
      "Role-gated admin APIs for categories, products and competitions (`src/lib/admin.ts:10-35`, `src/app/api/admin/**`).",
      "Competition join/leave API with transactional capacity checks (`src/app/api/competitions/[id]/join/route.ts:7-140`).",
    ],
    architecture: [
      { label: "Browser", detail: "Next.js App Router UI + Server Components" },
      { label: "Route Handlers", detail: "cart, checkout, orders, admin, competitions, auth" },
      { label: "Prisma 6", detail: "typed data access + migrations" },
      { label: "PostgreSQL", detail: "users, products, cart, orders, competitions" },
      { label: "Stripe", detail: "Checkout session + signed webhook" },
      { label: "SMTP", detail: "verification and password reset mail" },
    ],
    testingAndSecurity: [
      "Authentication uses bcrypt password hashing and JWT sessions; admin routes are role-gated.",
      "Stripe webhook drives fulfillment rather than trusting the client redirect.",
      "No automated test suite in this repo — a known gap.",
      "A debug `/api/test-db` route that queried all user records was removed on 25 Dec 2026; the live URL now returns 404. A full-history scan of the eight public repositories found no committed secrets.",
      "No real orders or payments were placed during verification.",
    ],
    limitations: [
      "README claims bilingual Arabic/English, but the UI is English-only (`<html lang=\"en\">` hardcoded, no i18n or RTL).",
      "Live `/competitions` returns 404 although the page exists in source.",
    ],
  },
  {
    slug: "pastevin",
    title: "pasteVIN",
    tagline:
      "VIN decoder with Express and MySQL: JWT and Google auth, DB VIN caching, credit accounting, saved search history, and live NHTSA decode/safety/recall data.",
    featured: true,
    liveUrl: "https://pastevin.onrender.com",
    repoUrl: "https://github.com/3qid/pasteVIN",
    screenshot: "/screenshots/pastevin.webp",
    role: "Solo implementation",
    stack: [
      "React 19",
      "Vite",
      "Express 5",
      "Sequelize 6",
      "MySQL",
      "JWT",
      "Google OAuth",
      "NHTSA APIs",
      "Jest",
    ],
    problem:
      "Vehicle decoding depends on third-party APIs with rate limits and no natural accounting layer. The app needed authenticated decoding, caching, a credit system and persistent history.",
    built: [
      "Auth API with signup/login/me/logout, JWT cookies, Google OAuth and Zod validation (`server/controllers/authController.js:12-162`, `server/middleware/validate.js:3-72`).",
      "Authenticated, rate-limited VIN decode that validates the VIN, checks the DB cache, calls NHTSA VPIC, stores the vehicle, deducts one credit and records history/transaction (`server/controllers/apiController.js:26-108`).",
      "NHTSA years/makes/models/manufacturer, safety ratings, recalls and complaints endpoints (`server/controllers/nhtsaController.js:6-99`).",
      "Paginated search history with notes/favorites/delete (`server/controllers/historyController.js:4-114`) and credit balance/transactions (`server/controllers/creditsController.js:4-49`).",
      "React frontend with auth context, protected routes, decode/search, vehicle info, history and profile pages (`client/src/App.jsx:16-52`).",
    ],
    architecture: [
      { label: "Browser", detail: "React 19 + Vite SPA" },
      { label: "Express 5 API", detail: "/api/auth, /api/search, /api/history, /api/credits, /api/nhtsa" },
      { label: "Sequelize + MySQL", detail: "users, vehicles, search history, credit transactions" },
      { label: "NHTSA APIs", detail: "VPIC decode, safety ratings, recalls, complaints" },
      { label: "Google OAuth", detail: "sign-in" },
    ],
    testingAndSecurity: [
      "Four Jest controller suites with mocks: `apiController.test.js`, `authController.test.js`, `creditsController.test.js`, `historyController.test.js`.",
      "Helmet, CORS, cookie-parser, rate limiting and Zod request validation (`server/server.js:44-81`).",
      "Live `/` and `/api/nhtsa/years` returned 200 with a real JSON year list during the 25 Dec 2026 verification.",
      "A hardcoded `CI_API_KEY` constant exists in `client/src/components/CarImage.jsx:3` — should move to server-side config.",
    ],
    limitations: [
      "External vehicle images depend on a third-party API key embedded in the frontend.",
      "Free Render tier sleeps when idle; first load can take about a minute.",
      "Decode depends on NHTSA API availability.",
    ],
  },
  {
    slug: "cineflex",
    title: "CineFlex",
    tagline:
      "Movie and TV discovery app with account-backed favorites, watch later, watch progress, search history and TMDB-powered recommendations.",
    featured: true,
    liveUrl: "https://cineflex-46p2.onrender.com/",
    repoUrl: "https://github.com/3qid/cineflex",
    screenshot: "/screenshots/cineflex.webp",
    role: "Solo implementation",
    stack: [
      "React 19",
      "Vite",
      "Express 5",
      "Sequelize / MySQL",
      "JWT",
      "bcryptjs",
      "TMDB API",
    ],
    problem:
      "TMDB supplies catalog data but not a user's personal watch state. CineFlex adds accounts and persisted lists/progress on top of live movie and TV data.",
    built: [
      "Email register/login with bcrypt and JWT (`server/controllers/AuthController.js:18-143`, `server/routes/authRoutes.js:6-9`).",
      "User list management: favorites, watch later, watching, watchlist, history, genres and TV episode progress (`server/controllers/UserController.js:5-308`, `server/routes/userRoutes.js:16-26`).",
      "TMDB multi-search, TV details, season/episode fetch and recommendations (`server/controllers/SearchController.js:1-220`, `server/controllers/RecommendationController.js:1-206`).",
      "React SPA with search/filter, detail modal and account pages (`client/src/App.jsx:105-520`).",
      "Express serves the built client in production (`server/app.js:42-50`).",
    ],
    architecture: [
      { label: "Browser", detail: "React 19 + Vite SPA" },
      { label: "Express 5 API", detail: "/api/auth, /api/user, /api/recommendations, /api/search, /api/tv" },
      { label: "Sequelize + MySQL", detail: "User with JSON lists and watch progress" },
      { label: "TMDB", detail: "search, details, seasons, recommendations" },
    ],
    testingAndSecurity: [
      "JWT bearer auth and bcrypt password hashing; TMDB and DB credentials are read from environment variables.",
      "No automated test suite in this repo — a known gap.",
      "Live `/api` returned 200 `{\"message\":\"CineFlex Server is live!\"}` during the 25 Dec 2026 verification.",
    ],
    limitations: [
      "Uses alpha `@sequelize/core` / `@sequelize/mysql` packages.",
      "No README, LICENSE or tests in the repository.",
      "Free Render tier sleeps when idle; first load can take about a minute.",
    ],
  },
];

export const moreWork: MoreWork[] = [
  {
    title: "CarShift",
    blurb:
      "Used-car marketplace with React, Express, MongoDB/JWT and a server-owned valuation engine with salvage-aware pricing breakdowns. Local full-stack implementation; source is not published and there is no public deployment for this codebase yet.",
    screenshot: "/screenshots/carshift.webp",
    tag: "Full-stack · local project",
  },
  {
    title: "ChefGPT",
    blurb:
      "React + Express + MongoDB chat app with JWT auth; recipe responses come from the external Google Gemini API, not a trained model.",
    liveUrl: "https://chefgpt-l488.onrender.com/",
    repoUrl: "https://github.com/3qid/ChefGpt-project",
    screenshot: "/screenshots/chefgpt.webp",
    tag: "Full-stack · external AI API",
  },
  {
    title: "DermaGuard",
    blurb:
      "Experimental skin-lesion classifier. Fine-tuned EfficientNet-B0 on HAM10000; saved test accuracy 0.7426, macro-F1 0.6159, melanoma recall 0.6090. Research prototype, never diagnostic.",
    liveUrl: "https://dermaguard-dee7.onrender.com/",
    repoUrl: "https://github.com/3qid/dermaguard",
    screenshot: "/screenshots/dermaguard.webp",
    tag: "ML · trained model · experimental",
  },
  {
    title: "SentinelLOLBins",
    blurb:
      "Team security project (XGBoost + frozen SecureBERT2.0 + Sigma-style rules). My part: FastAPI request/response contract connecting the scoring backend to the Streamlit analyst dashboard.",
    liveUrl: "https://sentinel-lolbins.onrender.com/",
    repoUrl: "https://github.com/3qid/SentinelLOLBins",
    screenshot: "/screenshots/sentinel.webp",
    tag: "Team · FastAPI integration",
  },
  {
    title: "CCTV Shoplifting Recognition",
    blurb:
      "Team computer-vision research demo. My part: full implementation in this repo (pretrained feature extractors + trained temporal head). Held-out test accuracy 0.7203; the 85% target was not met.",
    liveUrl: "https://shoplifting-event-recognition.onrender.com/",
    repoUrl: "https://github.com/3qid/shoplifting-event-recognition",
    screenshot: "/screenshots/cctv.webp",
    tag: "Team research · CV",
  },
  {
    title: "Flower vs Not Flower",
    blurb:
      "Pattern-recognition coursework: MobileNetV2 binary classifier (16/16 held-out test) and a five-type classifier (71/90, 78.9%), plus rose-head measurements and a Stable Diffusion v1.5 generation evaluation.",
    tag: "Pattern recognition · trained model",
  },
  {
    title: "Yelp Sentiment NLP",
    blurb:
      "NLP coursework: notebooks, TF-IDF + logistic regression baseline (0.9092 accuracy), frozen BERT benchmark (0.9650 on a 200-review evaluation), Tkinter GUI and an IEEE-format report.",
    tag: "NLP · academic",
  },
  {
    title: "ai-job-agent",
    blurb:
      "Personal Python CLI that discovers and scores UAE job listings, tailors CV/cover documents and keeps SQLite history, with an approval gate before applying.",
    tag: "Python CLI · tested",
  },
];

export const skills = [
  {
    area: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "React Router", "Streamlit"],
  },
  {
    area: "Backend & APIs",
    items: ["Node.js", "Express", "REST APIs", "FastAPI", "Next.js Route Handlers", "JWT", "bcrypt", "NextAuth"],
  },
  {
    area: "Databases",
    items: ["PostgreSQL", "Prisma", "MySQL", "Sequelize", "MongoDB", "Mongoose", "SQL"],
  },
  {
    area: "Integrations",
    items: ["Stripe Checkout + Webhooks", "Nodemailer / SMTP", "NHTSA APIs", "TMDB API", "Google OAuth", "Google Gemini API"],
  },
  {
    area: "Testing & tooling",
    items: ["Jest", "pytest", "Git", "Docker", "Vercel", "Render"],
  },
];

export const mlOwnership = [
  {
    kind: "Trained or fine-tuned in-project",
    items: [
      "DermaGuard — EfficientNet-B0 fine-tuned from ImageNet weights (author; test acc 0.7426, not diagnostic).",
      "Flower vs Not Flower — MobileNetV2 classifier (author; 16/16 binary, 78.9% 5-class).",
      "SentinelLOLBins — XGBoost + fusion head (team; my part was the FastAPI request/response layer).",
      "CCTV shoplifting — temporal GRU/attention head on pretrained features (team research demo; my part was the full implementation; test acc 0.7203).",
    ],
  },
  {
    kind: "Frozen pretrained encoder / feature extractor",
    items: [
      "cisco-ai/SecureBERT2.0-base (SentinelLOLBins).",
      "textattack/bert-base-uncased-SST-2 benchmark (Yelp Sentiment NLP).",
      "ResNet, CLIP and VideoMAE backbones (CCTV).",
      "ImageNet-pretrained weights initialized before fine-tuning (DermaGuard, Flower).",
    ],
  },
  {
    kind: "External AI API called",
    items: ["Google Gemini API in ChefGPT — no model trained there."],
  },
];
