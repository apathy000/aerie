export const siteUrl = new URL(process.env.SITE_URL || "http://localhost:3000");
export const isPublicSite = Boolean(process.env.SITE_URL) && !["localhost", "127.0.0.1"].includes(siteUrl.hostname);
