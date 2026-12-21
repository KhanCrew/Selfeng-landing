import { useEffect, useId, useRef, useState } from "react";
import { useMaskito } from "@maskito/react";
import { maskitoPhone } from "@maskito/phone";
import metadata from "libphonenumber-js/min/metadata";
import { CONFIG, MODES, buildLead, checkName, checkPhone, digitsOf, sendLead, stat, trackLead } from "../lib/lead.js";
import { Arrow, Check, Lock, Plane, Warn } from "./icons.js";
import { HaloInput } from "./ui/halo-input";
import ParticleButton from "./kokonutui/particle-button";

const PHONE_MASK = maskitoPhone({ countryIsoCode: "UZ", metadata, strict: true, separator: " ", format: "NATIONAL" });

// Free lessons keep the CRM's "modal-free" tag wherever they start; the page form's question keeps "form-info".
const INTENTS = {
  sheet: { free: MODES.free, info: MODES.info },
  inline: { free: { ...MODES.free, stat: "Sahifadagi forma" }, info: { source: "form-info", stat: "Sahifadagi forma" } },
};

// Brand-coloured burst when a lead lands; loaded only then, skipped under reduced motion.
const celebrate = () =>
  import("canvas-confetti").then(({ default: confetti }) =>
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 }, colors: ["#ffd23f", "#ff5d73", "#1fc46a", "#ff8a1f", "#ffffff"], disableForReducedMotion: true, zIndex: 60 }),
  ).catch(() => {});

const SEND_ERROR ="Ariza yuborilmadi. Internetni tekshirib, qayta urinib ko‘ring yoki Telegram orqali yozing.";

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-extrabold text-ink">{label}</label>
      {children}
      {error && (
        <p id={id + "-err"} className="mt-1.5 flex items-center gap-1.5 text-[14px] font-bold text-bad">
          <Warn className="size-4 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

const INPUT = "text-[18px] font-bold md:text-[18px] placeholder:font-semibold placeholder:text-ink-soft/80";
const STATUS = { sending: "pending", success: "success", error: "error" };

export default function LeadForm({ variant = "sheet", mode = "free" }) {
  const id = useId();
  const maskRef = useMaskito({ options: PHONE_MASK });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ step: "idle" });
  const lastTry = useRef({});
  // Until React runs, a native submit would put the name and phone in the URL: keep the buttons off.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const intents = INTENTS[variant];
  const statName = intents[mode].stat;

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const intent = variant === "inline" ? e.nativeEvent.submitter?.value || "free" : mode;
    const name = form.elements.name.value;
    const phone = form.elements.phone.value;
    const next = { name: checkName(name), phone: checkPhone(phone) };
    setErrors(next);
    if (next.name || next.phone) {
      form.elements[next.name ? "name" : "phone"].focus();
      return;
    }
    const { source, stat: statFor } = intents[intent];
    setState({ step: "sending", intent });
    // A retry of the same lead keeps its id: the first try may have arrived even though the answer did not.
    const key = [name.trim(), digitsOf(phone), source].join("|");
    if (lastTry.current.key !== key) lastTry.current = { key, submissionId: crypto.randomUUID() };
    try {
      await sendLead(buildLead({ name, phone, source, website: form.elements.website.value, submissionId: lastTry.current.submissionId }));
      trackLead();
      stat(statFor, "sent");
      setState({ step: "success", intent });
      celebrate();
      // Let the button's burst and the confetti land before the thank-you (or Telegram) replaces the form.
      await new Promise((r) => setTimeout(r, 900));
      setState({ step: "done", intent, name: name.trim() });
      if (intent === "free") window.location.href = CONFIG.telegramUrl;
    } catch {
      setState({ step: "error", intent });
    }
  }

  if (state.step === "done") {
    const free = state.intent === "free";
    return (
      <div role="status" className="grid justify-items-center py-4 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-mint text-good"><Check className="size-9" /></span>
        <p className="mt-4 text-2xl font-black">Rahmat, {state.name}!</p>
        <p className="mt-1.5 max-w-[30ch] text-[17px] font-semibold text-ink-soft">
          {free ? "Bepul dars Telegram botda ochilyapti." : "Arizangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz."}
        </p>
        {free && (
          <a href={CONFIG.telegramUrl} className="btn btn-coral mt-5 h-14 px-7 text-[18px]">
            <Plane className="size-6" /> Telegramni ochish
          </a>
        )}
      </div>
    );
  }

  const sending = state.step === "sending" || state.step === "success" || !ready;
  const statusOf = (intent) => (state.intent === intent && STATUS[state.step]) || "idle";
  const clear = (key) => errors[key] && setErrors({ ...errors, [key]: "" });

  return (
    <form noValidate onSubmit={submit} data-buzzi-manual={statName} className="grid gap-4">
      <Field id={id + "n"} label="Ismingiz" error={errors.name}>
        <HaloInput
          invalid={!!errors.name}
          innerRowClassName="min-h-[58px] px-4"
          id={id + "n"}
          name="name"
          type="text"
          autoComplete="given-name"
          maxLength={60}
          placeholder="Masalan, Aziz"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? id + "n-err" : undefined}
          onInput={() => clear("name")}
          className={INPUT}
        />
      </Field>
      <Field id={id + "p"} label="Telefon raqamingiz" error={errors.phone}>
        <HaloInput
          invalid={!!errors.phone}
          innerRowClassName="min-h-[58px] px-4"
          leadingSlot={<span className="text-[18px] font-extrabold text-ink-soft">+998</span>}
          id={id + "p"}
          ref={maskRef}
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="90 123 45 67"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? id + "p-err" : undefined}
          onInput={() => clear("phone")}
          className={INPUT + " tracking-wide"}
        />
      </Field>
      <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" className="absolute -left-[9999px]" />

      <div className={variant === "inline" ? "mt-1 grid gap-3 sm:grid-cols-[1.4fr_1fr]" : "mt-1 grid"}>
        {(variant === "inline" || mode === "free") && (
          <ParticleButton
            type="submit" name="intent" value="free" disabled={sending} status={statusOf("free")} fitContent={false}
            pendingLabel="Yuborilmoqda" successLabel="Yuborildi" errorLabel="Qayta urinish" icon={<Arrow className="size-5" />}
            className="btn btn-sun h-[60px] rounded-full font-black bg-sun px-6 text-[19px] text-ink hover:bg-[#ffda5c] disabled:opacity-70"
          >
            Bepul darsni olish
          </ParticleButton>
        )}
        {(variant === "inline" || mode === "info") && (
          <ParticleButton
            type="submit" name="intent" value="info" disabled={sending} status={statusOf("info")} fitContent={false}
            pendingLabel="Yuborilmoqda" successLabel="Yuborildi" errorLabel="Qayta urinish"
            className={`btn h-[60px] rounded-full font-black px-6 text-[18px] disabled:opacity-70 ${variant === "inline" ? "btn-ghost bg-tint text-coral-ink hover:bg-[#ffdcd6]" : "btn-coral bg-coral-deep text-white hover:bg-coral-deep"}`}
          >
            {variant === "inline" ? "Savolim bor" : "Yuborish"}
          </ParticleButton>
        )}
      </div>

      {state.step === "error" && <p role="alert" className="text-center text-[15px] font-bold text-bad">{SEND_ERROR}</p>}
      <p className="flex items-center justify-center gap-1.5 text-center text-[14px] font-semibold text-ink-soft">
        <Lock className="size-4 shrink-0" /> Ma’lumotlaringiz faqat siz bilan bog‘lanish uchun ishlatiladi.
      </p>
    </form>
  );
}
