export const money = (n) => "$" + Math.round(Number(n) || 0).toLocaleString();
export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
