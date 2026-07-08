export type DealKind =
  | "Requirement"
  | "Supplier"
  | "Investment"
  | "Tender"
  | "Startup"
  | "Partnership"
  | "Export"
  | "Business";

export type Deal = {
  id: string;
  kind: DealKind;
  title: string;
  company: string;
  location: string;
  value?: string;
  meta?: string;
  verified?: boolean;
  posted: string;
  description: string;
  docs?: string[];
  likes: number;
  comments: number;
};

export const DEALS: Deal[] = [
  {
    id: "d1",
    kind: "Requirement",
    title: "Need 800 Tons TMT Steel",
    company: "ABC Infra Pvt Ltd",
    location: "Hyderabad",
    value: "₹5.4 Cr",
    meta: "Delivery in 10 days",
    verified: true,
    posted: "12 minutes ago",
    description: "Looking for ISI certified TMT steel. Immediate requirement for a large infrastructure project. Quotes from verified manufacturers only.",
    docs: ["GST", "PAN", "Factory License"],
    likes: 24,
    comments: 8,
  },
  {
    id: "d2",
    kind: "Supplier",
    title: "Sri Lakshmi Steels — Steel, Iron, Pipes",
    company: "Sri Lakshmi Steels",
    location: "Hyderabad",
    meta: "Available this week · ★★★★★",
    verified: true,
    posted: "1 hour ago",
    description: "Manufacturer of MS plates, GI pipes and TMT bars. 25,000T/mo capacity. Serving Telangana, AP and Karnataka.",
    likes: 41,
    comments: 12,
  },
  {
    id: "d3",
    kind: "Investment",
    title: "AI Logistics Startup — Raising ₹3 Cr",
    company: "RouteMind Labs",
    location: "Bengaluru",
    value: "₹3 Cr · Seed",
    meta: "18% Equity · Verified Startup",
    verified: true,
    posted: "3 hours ago",
    description: "Building an AI copilot for warehouse ops. 4 pilots live. Raising seed round to expand across South India.",
    likes: 88,
    comments: 22,
  },
  {
    id: "d4",
    kind: "Tender",
    title: "Road Construction — NH Package",
    company: "AP Government",
    location: "Andhra Pradesh",
    value: "₹124 Cr",
    meta: "Closing in 8 days · AI Summary Available",
    verified: true,
    posted: "Today",
    description: "Government tender for state highway construction. EMD ₹2 Cr. Bidders must have ₹50 Cr+ turnover.",
    docs: ["GST", "PAN", "Turnover proof"],
    likes: 12,
    comments: 3,
  },
  {
    id: "d5",
    kind: "Business",
    title: "JSR Industries opened a new manufacturing unit",
    company: "JSR Industries",
    location: "Vizag",
    meta: "1.2 lakh sq ft · 300 jobs",
    posted: "Today",
    description: "New manufacturing unit inaugurated in Vizag SEZ. Focused on precision components for auto exports.",
    likes: 210,
    comments: 34,
  },
  {
    id: "d6",
    kind: "Partnership",
    title: "Exclusive distributor wanted across Tamil Nadu",
    company: "GreenLeaf FMCG",
    location: "Chennai",
    meta: "3-year deal · 8 SKUs",
    verified: true,
    posted: "5 hours ago",
    description: "Looking for an established distributor for our organic FMCG range. Margins 22%. Marketing support included.",
    likes: 33,
    comments: 9,
  },
  {
    id: "d7",
    kind: "Export",
    title: "UAE buyer — spices, monthly repeat orders",
    company: "Al Nour Trading",
    location: "Dubai, UAE",
    value: "USD 180K/mo",
    verified: true,
    posted: "Yesterday",
    description: "Verified importer looking for turmeric, chilli and coriander suppliers with FSSAI + APEDA certification.",
    likes: 55,
    comments: 14,
  },
  {
    id: "d8",
    kind: "Startup",
    title: "Warehouse robotics — pilot customers wanted",
    company: "PicoBot Robotics",
    location: "Pune",
    meta: "Series-A ready",
    posted: "2 days ago",
    description: "Autonomous pick-and-place robots for e-commerce warehouses. Looking for 3 pilot customers in Q3.",
    likes: 74,
    comments: 19,
  },
];

export const CATEGORIES = [
  {
    icon: "🏭",
    key: "Requirements",
    desc: "Businesses looking to buy products or services.",
    items: ["Need 500 Tons Steel", "Need Packaging Supplier", "Need Transport Partner"],
  },
  {
    icon: "📦",
    key: "Suppliers",
    desc: "Manufacturers, wholesalers, distributors and service providers.",
    items: ["Cement Manufacturer", "Steel Supplier", "Bulk Chemical Supplier"],
  },
  {
    icon: "📑",
    key: "Tenders",
    desc: "Government and private tenders.",
    items: ["Government Projects", "Corporate Procurement", "Infrastructure Contracts"],
  },
  {
    icon: "💰",
    key: "Investments",
    desc: "Investment opportunities and fundraising.",
    items: ["Startup Funding", "Business Expansion", "Angel & VC Deals"],
  },
  {
    icon: "🤝",
    key: "Partnerships",
    desc: "Business collaborations.",
    items: ["Distributor Wanted", "Franchise Opportunity", "Manufacturing Partner", "Joint Venture"],
  },
  {
    icon: "🚀",
    key: "Startups",
    desc: "Startup ecosystem.",
    items: ["Startup Launches", "MVP Demo", "Hiring Co-founders", "Pilot Customers"],
  },
  {
    icon: "🌍",
    key: "Trade",
    desc: "Import, export and international business.",
    items: ["Export Opportunities", "Import Requests", "Global Buyers", "Trade Leads"],
  },
  {
    icon: "🏢",
    key: "Properties & Infrastructure",
    desc: "Industrial and commercial assets.",
    items: ["Factory for Sale", "Warehouse Lease", "Industrial Land", "Office Space"],
  },
  {
    icon: "⚙️",
    key: "Machinery & Equipment",
    desc: "Industrial equipment marketplace.",
    items: ["Used Machinery", "CNC Machines", "Heavy Equipment", "Plant Machinery"],
  },
  {
    icon: "💼",
    key: "Services",
    desc: "Professional and industrial services.",
    items: ["Logistics", "Construction", "Marketing", "Software Development", "Finance & Legal", "HR & Recruitment"],
  },
];

export const kindAccent: Record<DealKind, string> = {
  Requirement: "bg-brand",
  Supplier: "bg-brand-ink",
  Investment: "bg-brand-purple",
  Tender: "bg-brand-warning",
  Startup: "bg-brand-success",
  Partnership: "bg-[oklch(0.72_0.16_50)]",
  Export: "bg-[oklch(0.68_0.16_20)]",
  Business: "bg-brand-muted",
};

export const kindIcon: Record<DealKind, string> = {
  Requirement: "🏗",
  Supplier: "🏭",
  Investment: "💰",
  Tender: "📑",
  Startup: "🚀",
  Partnership: "🤝",
  Export: "🌍",
  Business: "🏢",
};