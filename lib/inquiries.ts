import { projects, specialties } from "./content";

export const budgets = ["Still exploring", "Under $250,000", "$250,000–$750,000", "$750,000–$1.5M", "Over $1.5M"] as const;

const fields = ["name", "email", "service", "location", "budget", "message", "project"] as const;

export type Inquiry = Record<(typeof fields)[number], string>;
export type InquiryErrors = Partial<Record<keyof Inquiry | "form", string>>;

const limits: Record<keyof Inquiry, number> = {
  name: 100, email: 254, service: 50, location: 140, budget: 50, message: 2400, project: 80,
};

export function validateInquiry(value: unknown): { inquiry: Inquiry; errors: InquiryErrors } {
  const input = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
  const inquiry = Object.fromEntries(fields.map(field =>
    [field, typeof input[field] === "string" ? input[field].trim() : ""])) as Inquiry;
  const errors: InquiryErrors = {};
  if (!inquiry.name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(inquiry.email)) errors.email = "Enter a valid email address.";
  if (!specialties.some(service => service === inquiry.service)) errors.service = "Choose the service that best fits.";
  if (inquiry.message.length < 20) errors.message = "Describe your project in at least 20 characters.";
  if (inquiry.budget && !budgets.some(budget => budget === inquiry.budget)) errors.budget = "Choose one of the listed budgets.";
  if (inquiry.project && !projects.some(project => project.slug === inquiry.project)) errors.form = "Open the contact page again to update the related project.";
  for (const field of fields) {
    if (inquiry[field].length > limits[field]) errors[field] = `Use at most ${limits[field]} characters.`;
  }
  return { inquiry, errors };
}
