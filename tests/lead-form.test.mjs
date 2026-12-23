import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { CONFIG, MODES, buildLead, checkName, checkPhone, digitsOf, sendLead, telegramUrl } from "../src/lib/lead.js";

const read = (p) => readFile(new URL(p, import.meta.url), "utf8");

test("lead forms post to the production CRM bridge and the bot's t.me page", () => {
  assert.equal(CONFIG.leadEndpoint, "https://selfeng.uz/landing-leads/landing-leads");
  assert.equal(telegramUrl(), "https://t.me/SelfEnguzbot?start=web");
  assert.equal(MODES.free.source, "modal-free");
  assert.equal(MODES.info.source, "modal-enroll");
});

test("phone digits: pasted +998 is dropped, real UZ numbers pass, junk fails", () => {
  assert.equal(digitsOf("+998 90 123 45 67"), "901234567");
  assert.equal(digitsOf("90 123 45 67"), "901234567");
  for (const ok of ["90 123 45 67", "33 111 22 33", "77 123 45 67", "20 123 45 67"]) assert.equal(checkPhone(ok), "", ok);
  assert.match(checkPhone("90 123"), /9 ta raqam/);
  assert.notEqual(checkPhone("00 123 45 67"), "");
  assert.notEqual(checkName(" a "), "");
  assert.equal(checkName("Ali"), "");
});

test("buildLead keeps the CRM payload shape", () => {
  const lead = buildLead({ name: "  Aziz ", phone: "90 123 45 67", source: "form-info", website: "" });
  assert.deepEqual(Object.keys(lead).sort(), ["createdAt", "name", "page", "phone", "source", "submissionId", "website"]);
  assert.equal(lead.name, "Aziz");
  assert.equal(lead.phone, "+998901234567");
  assert.equal(lead.page, "selfeng");
  assert.match(lead.submissionId, /^[0-9a-f-]{36}$/);
});

test("leads from /kurs, the ad page, are marked; other pages are not", (t) => {
  t.after(() => delete globalThis.location);
  for (const [pathname, page] of [["/kurs", "selfeng-kurs"], ["/kurs/", "selfeng-kurs"], ["/", "selfeng"], ["/kurslar", "selfeng"]]) {
    globalThis.location = { pathname };
    assert.equal(buildLead({ name: "Ali", phone: "901234567", source: "form-info" }).page, page, pathname);
    assert.equal(telegramUrl(), `https://t.me/SelfEnguzbot?start=${page === "selfeng" ? "web" : "kurs"}`, pathname);
  }
});

test("a retry can keep its submissionId, and a hanging request is cut off", async () => {
  const submissionId = "13abdacd-a0da-40eb-b7f0-609ea00000d3";
  assert.equal(buildLead({ name: "Ali", phone: "901234567", source: "form-info", submissionId }).submissionId, submissionId);
  let signal;
  await sendLead({}, async (_url, init) => ((signal = init.signal), { ok: true }));
  assert.ok(signal instanceof AbortSignal);
});

test("sendLead posts JSON and throws when the CRM refuses", async () => {
  const calls = [];
  await sendLead({ a: 1 }, async (url, init) => (calls.push([url, init]), { ok: true }));
  assert.equal(calls[0][0], CONFIG.leadEndpoint);
  assert.equal(calls[0][1].method, "POST");
  assert.equal(calls[0][1].body, '{"a":1}');
  await assert.rejects(sendLead({}, async () => ({ ok: false, status: 502 })), /HTTP 502/);
});

test("the free lesson opens the bot only after the CRM accepted the lead", async () => {
  const src = await read("../src/components/LeadForm.jsx");
  const sent = src.indexOf("await sendLead(");
  const tracked = src.indexOf("trackLead()", sent);
  const redirect = src.indexOf("window.location.href = telegramUrl()");
  assert.ok(sent > -1 && tracked > sent && redirect > tracked);
  assert.match(src, /name="website"/);
  assert.match(src, /data-buzzi-manual=/);
});

test("analytics stay on the page: Meta Pixel, Buzzi Stats, Umami", async () => {
  const layout = await read("../src/layouts/Base.astro");
  assert.match(layout, /fbq\('init', '1101808509578039'\)/);
  assert.match(layout, /go\.pixolog\.com\/script\.js" data-website-id="f637f8fc-a924-4680-beab-b2c9469ee281"/);
  assert.match(layout, /go\.pixolog\.com\/clicks\.js/);
  assert.match(layout, /stats\.selfeng\.uz\/script\.js" data-website-id="c46d55e9-c1db-43ea-9974-f6662c529f4a"/);
});

test("the /kurs pixel starts on selfeng.uz only, and names each tap once", async () => {
  const { eventOfClick, startKursPixel } = await import("../src/lib/kursPixel.js");
  const calls = [];
  globalThis.window = { fbq: (...args) => calls.push(args) };
  globalThis.document = { addEventListener() {} };
  globalThis.location = { hostname: "localhost", pathname: "/kurs" };
  startKursPixel();
  assert.equal(calls.length, 0);
  globalThis.location.hostname = "selfeng.uz";
  startKursPixel();
  assert.deepEqual(calls.map((c) => c.slice(0, 3)), [
    ["init", "3795941923892425"],
    ["trackSingle", "3795941923892425", "PageView"],
    ["trackSingle", "3795941923892425", "ViewContent"],
  ]);
  for (const key of ["window", "document", "location"]) delete globalThis[key];

  const tap = (part) => eventOfClick({ closest: (selector) => selector.includes(part) || null })?.[1];
  assert.equal(tap('data-open="free"'), "BepulDarsClick");
  assert.equal(tap('data-open="info"'), "Contact");
  assert.equal(tap("t.me/selfengsupport"), "Contact");
  assert.equal(tap("nothing"), undefined);
});
