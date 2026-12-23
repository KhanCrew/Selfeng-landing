// The ad pixel of selfeng.uz/kurs, next to the site's own pixel in Base.astro, which stays as it is.
// Lead is not sent here: lead.js calls plain fbq("track", "Lead"), which reaches every started pixel, this one too.
import { CONFIG } from "./lead.js";

const KURS_PIXEL = "3795941923892425"; // selfeng.uz kurs

/** The event a tap on the page means for the ad pixel, or null. */
export function eventOfClick(target) {
  if (target.closest('[data-sticky] [data-open="free"]')) return ["trackSingleCustom", "BepulDarsClick", { joy: "sticky" }];
  // "Ma’lumot olish" is a form on this page, not a Telegram link.
  if (target.closest('[data-open="info"], #ariza button[value="info"]')) return ["trackSingle", "Contact", { destination: "forma", source: "kurs" }];
  if (target.closest(`a[href="${CONFIG.supportUrl}"]`)) return ["trackSingle", "Contact", { destination: "telegram", source: "kurs" }];
  return null;
}

export function startKursPixel() {
  // No fbq: the Buzzi Stats preview.
  if (!/^(www\.)?selfeng\.uz$/.test(location.hostname) || typeof window.fbq !== "function") return;
  // Base.astro's inline script has already queued its own init and PageView, so that PageView stays with the old pixel.
  window.fbq("init", KURS_PIXEL);
  window.fbq("trackSingle", KURS_PIXEL, "PageView");
  window.fbq("trackSingle", KURS_PIXEL, "ViewContent", { content_name: "kurs_ingliz_tili", content_category: "kurs" });
  document.addEventListener("click", (e) => {
    const found = eventOfClick(e.target);
    if (found) window.fbq(found[0], KURS_PIXEL, found[1], found[2]);
  });
}
