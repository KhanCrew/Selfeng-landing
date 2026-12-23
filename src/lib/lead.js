// Lead plumbing shared by every form: endpoint, payload, analytics. Behaviour matches the old index.html.
import { isValidPhoneNumber } from "libphonenumber-js/min";

export const CONFIG = {
  leadEndpoint: "https://selfeng.uz/landing-leads/landing-leads",
  telegramUrl: "https://t.me/SelfEnguzbot?start=",
  supportUrl: "https://t.me/selfengsupport",
  youtubeEmbedUrl: "https://www.youtube.com/embed/jkKgSbUv1E4",
  visitEndpoint: "https://selfeng-visits.shohruxaxmedov04.workers.dev/hit",
};

// Each mode keeps the CRM source and the Buzzi form name the old page sent.
export const MODES = {
  free: { source: "modal-free", stat: "Bepul dars" },
  info: { source: "modal-enroll", stat: "Ma’lumot olish" },
};

export const digitsOf = (value) => value.replace(/\D/g, "").replace(/^998(?=\d{9})/, "").slice(0, 9);

export function checkName(name) {
  return name.trim().length >= 2 ? "" : "Ismingizni yozing";
}

export function checkPhone(value) {
  const d = digitsOf(value);
  if (d.length !== 9) return "9 ta raqam kerak, masalan 90 123 45 67";
  if (!isValidPhoneNumber("+998" + d)) return "Bunday raqam yo‘q. Operator kodini tekshiring";
  return "";
}

// selfeng.uz/kurs is the home page for ads: the API sends its leads to the CRM as Target Web.
const isKurs = () => /^\/kurs\/?$/.test(globalThis.location?.pathname ?? "");

// The bot counts people from /kurs apart from the rest of the site.
export const telegramUrl = () => CONFIG.telegramUrl + (isKurs() ? "kurs" : "web");

export function buildLead({ name, phone, source, website = "", submissionId = crypto.randomUUID() }) {
  return {
    submissionId,
    name: name.trim(),
    phone: "+998" + digitsOf(phone),
    source,
    page: isKurs() ? "selfeng-kurs" : "selfeng",
    createdAt: new Date().toISOString(),
    website,
  };
}

export const stat = (name, step) => {
  if (typeof window !== "undefined" && window.buzzi) window.buzzi.form(name, step);
};

const SEND_TIMEOUT_MS = 20_000;

// Resolves once the CRM bridge accepted the lead; throws otherwise, also when the network hangs.
export async function sendLead(lead, fetchImpl = fetch) {
  const res = await fetchImpl(CONFIG.leadEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    signal: globalThis.AbortSignal?.timeout?.(SEND_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
}

export function trackLead() {
  if (typeof window !== "undefined" && typeof window.fbq === "function") window.fbq("track", "Lead");
}
