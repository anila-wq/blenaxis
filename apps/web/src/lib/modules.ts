export const BLENAXIS_MODULES = [
  "User Management",
  "SaaS Admin Management",
  "Pre-Sales",
  "Planning",
  "BOQ & Cost Management",
  "Procurement & Material Management",
  "Execution & Task Management",
  "Quality Management",
  "Safety Management",
  "Contractor & Billing",
  "Finance & Accounting",
  "Post-Sales",
] as const;

export type BlenaxisModule = (typeof BLENAXIS_MODULES)[number];
