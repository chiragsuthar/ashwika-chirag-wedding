import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import QRCode from "qrcode";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import {
  DAYS, EVENTS, FIRMS, LANGS, LAWN_MAPS_URL, MANTRAS, WADI_MAPS_URL, WEDDING_UTC,
  evStart, fmtEvent, gcalUrl,
} from "./data";
import { Bouquet, Drapes, Icon, ICONS, Monogram, PaperLeaves, Plaque, Vines } from "./decor";
import { useI18n } from "./i18n";
import { musicSnapshot, startMusic, stopMusic, subscribeMusic } from "./music";
import { burst, chime, hearts, shower, vibrate } from "./fx";

const asset = (dir: string, n: string) => `${import.meta.env.BASE_URL}${dir}/${n}.webp`;

/** Gold line art (from the card) recoloured with a CSS mask. */
function Art({ name, className = "" }: { name: string; className?: string }) {
  return <span aria-hidden className={`tint inline-block ${className}`} style={{ "--img": `url("${new URL(asset("art", name), document.baseURI).href}")` } as CSSProperties} />;
}

/** Hairline with a small heart. */
function Divider() {
  return (
    <div aria-hidden className="mx-auto my-6 flex max-w-[220px] items-center gap-3 text-ink">
      <span className="h-px flex-1 bg-line" />
      <svg viewBox="0 0 24 22" className="h-3.5 w-3.5" fill="currentColor"><path d="M12 21C5 15 1 11.5 1 7a6 6 0 0 1 11-3.3A6 6 0 0 1 23 7c0 4.5-4 8-11 14z" /></svg>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

/** Flowing script for English; the Gujarati and Hindi display faces for the others. */
const useScript = () => (useI18n().lang === "en" ? "font-script leading-[1.15]" : "font-display font-medium leading-[1.35]");

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay }} className={className}>{children}</motion.div>
  );
}

function Title({ kicker, title }: { kicker: string; title: string }) {
  const script = useScript(), { lang } = useI18n();
  return (
    <Reveal className="text-center">
      <p className="kicker">{kicker}</p>
      <h2 className={`${script} mt-3 text-ink ${lang === "en" ? "text-[clamp(2.8rem,8vw,4rem)]" : "text-[clamp(2rem,5.5vw,3rem)]"}`}>{title}</h2>
      <Divider />
    </Reveal>
  );
}

/* ---------------- header ---------------- */
function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div role="group" aria-label="Language" className="flex rounded-full border border-line bg-[#fffdf8]/80 p-1 text-sm">
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}
          className={`cursor-pointer rounded-full px-3 py-1 transition ${lang === l.code ? "bg-green text-[#f4efe4]" : "text-muted hover:text-ink"}`}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 40);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-500 ${solid ? "bg-ivory/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur" : ""}`}>
      <div className="gutter mx-auto flex max-w-5xl items-center justify-between py-3">
        <a href="#top" className="font-script text-3xl text-ink no-underline">A &amp; C</a>
        <LangSwitch />
      </div>
      <motion.div aria-hidden className="h-[2px] origin-left bg-gradient-to-r from-sage via-green to-sage" style={{ scaleX }} />
    </header>
  );
}

/* ---------------- opening card ---------------- */
function Cover({ onOpen }: { onOpen: () => void }) {
  const { t, d } = useI18n();
  const [opening, setOpening] = useState(false);
  const open = () => {
    if (opening) return;
    setOpening(true); shower(2600);
    try { chime(); } catch { /* audio blocked */ }
    setTimeout(onOpen, 1300);
  };
  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-label={t("gateOpen")}>
      {(["l", "r"] as const).map((side) => (
        <motion.div key={side} className={`absolute top-0 bottom-0 w-1/2 overflow-hidden ${side === "l" ? "left-0" : "right-0"}`}
          style={{ background: `linear-gradient(${side === "l" ? "to right" : "to left"}, #8b9674 0%, #98a382 55%, #8e9a76 92%, #6f7b5b 100%)` }}
          animate={opening ? { x: side === "l" ? "-100%" : "100%" } : { x: 0 }} transition={{ duration: 1.3, ease: [0.7, 0, 0.3, 1] }}>
          <PaperLeaves flip={side === "r"} />
        </motion.div>
      ))}
      <AnimatePresence>
        {!opening && (
          <motion.div exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.45 }} className="gutter absolute inset-0 grid place-items-center text-center text-[#f6f3e6]">
            <div className="flex flex-col items-center">
              <p lang="gu" className="text-2xl" style={{ fontFamily: '"Noto Serif Gujarati", serif', textShadow: "0 1px 6px rgb(50 60 38 / .6)" }}>ભલે પધાર્યા</p>
              <motion.button type="button" onClick={open} aria-label={t("gateOpen")} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                animate={{ y: [0, -5, 0] }} transition={{ y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" } }} className="my-6 cursor-pointer"><Plaque /></motion.button>
              <button type="button" onClick={open} className="btn btn-green">{t("gateOpen")}</button>
              <p className="mt-5 rounded-full bg-[#5c6a49]/70 px-4 py-1 text-sm">{t("bride")} &amp; {t("groom")} · {d("23 – 24")} {t("month")}</p>
              <div className="mt-5"><LangSwitch /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- opening ---------------- */
const PETALS = Array.from({ length: 14 }, (_, i) => ({ left: `${(i * 37) % 100}%`, delay: `${(i * 1.3) % 11}s`, dur: `${11 + (i % 5) * 2}s`, scale: 0.7 + (i % 4) * 0.15 }));

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  let s = Math.max(0, Math.floor((WEDDING_UTC - now) / 1000));
  const D = Math.floor(s / 86400); s %= 86400;
  const H = Math.floor(s / 3600); s %= 3600;
  return { done: WEDDING_UTC <= now, D, H, M: Math.floor(s / 60), S: s % 60 };
}

function Flip({ v }: { v: string }) {
  return (
    <span className="relative inline-flex h-[1.1em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={v} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>{v}</motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Arched couple photo; double-tap sends hearts. Kept free of 3D transforms so it stays sharp. */
function TiltPhoto() {
  const last = useRef(0);
  const tap = (e: MouseEvent) => { const now = Date.now(); if (now - last.current < 330) { hearts(e.clientX, e.clientY); vibrate(15); } last.current = now; };
  return (
    <div onClick={tap} className="relative cursor-pointer">
      <div aria-hidden className="absolute -inset-2 rounded-t-full rounded-b-lg border border-line bg-paper shadow-[0_24px_50px_-26px_rgba(77,68,55,.6)]" />
      <img src={asset("photos", "couple-marina")} alt="Ashwika and Chirag" draggable={false} decoding="async" className="relative aspect-[3/4] w-full rounded-t-full rounded-b object-cover object-[50%_30%] select-none" />
      <Bouquet className="pointer-events-none absolute -bottom-12 left-1/2 w-[118%] max-w-none -translate-x-1/2" />
    </div>
  );
}

function Hero() {
  const { t, d, lang } = useI18n();
  const c = useCountdown();
  const pad = (n: number) => d(String(n).padStart(2, "0"));
  const script = useScript();
  const nameCls = lang === "en" ? "font-script text-[clamp(3.2rem,12vw,5.8rem)] leading-[1.05]" : "font-display text-[clamp(2.3rem,9vw,4.4rem)] leading-[1.25] font-medium";
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20">
      <Drapes />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[2]">
        {PETALS.map((p, i) => <span key={i} className="petal" style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, scale: String(p.scale) }} />)}
      </div>
      <div className="relative z-[3] mx-auto max-w-3xl px-16 text-center sm:px-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="pt-10 sm:pt-20">
          <Art name="ganesh" className="h-16 w-16 text-gold" />
          <p className="mt-2 text-sm text-muted">{t("mantra")}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }} className="mt-6">
          <p lang="gu" className="text-xl text-ink" style={{ fontFamily: '"Noto Serif Gujarati", serif' }}>ભલે પધાર્યા</p>
          {t("welcome") && <p className="text-xs text-muted">{t("welcome")}</p>}
          <p className={`${script} gold-script mt-3 ${lang === "en" ? "text-[clamp(2.7rem,8vw,5rem)]" : "text-[clamp(1.9rem,6vw,3.4rem)]"}`}>{t("shubh")}</p>
          <Divider />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.2 }} className="mt-4 text-ink">
          <motion.button type="button" onClick={(e) => burst(e.clientX, e.clientY, 60)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className={`shimmer block w-full cursor-pointer ${nameCls}`}>{t("bride")}</motion.button>
          <span className="font-display my-1 block text-2xl text-gold italic">&amp;</span>
          <motion.button type="button" onClick={(e) => burst(e.clientX, e.clientY, 60)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className={`shimmer block w-full cursor-pointer ${nameCls}`}>{t("groom")}</motion.button>
        </motion.h1>
        <p className="mt-2 text-xs text-muted">✿ {t("tapNames")} ✿</p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}>
          <Divider />
          <div className="-mx-8 grid max-w-md grid-cols-2 divide-x divide-line sm:mx-auto">
            {([[23, "sat", "day1Note"], [24, "sun", "day2Note"]] as const).map(([n, w, note]) => (
              <div key={n} className="px-3">
                <p className="text-sm text-muted">{t(w)}</p>
                <p className="font-display text-[clamp(2.8rem,10vw,3.6rem)] leading-tight gold-script">{d(n)}</p>
                <p className="text-sm text-ink">{t("month")}</p>
                <p className="mt-1 text-xs text-gold">{t(note)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-muted">{t("heroPlace")}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1.2 }} className="relative left-1/2 mt-14 w-[min(340px,74vw)] -translate-x-1/2">
          <TiltPhoto />
        </motion.div>

        <Reveal className="-mx-10 mt-24 sm:mx-0">
          <p className="kicker">{t("countLabel")}</p>
          {c.done ? (
            <p className="font-display mt-4 text-2xl text-ink">{t("countDone")}</p>
          ) : (
            <div className="mx-auto mt-5 grid max-w-md grid-cols-4 divide-x divide-line">
              {([[d(c.D), t("cDays")], [pad(c.H), t("cHours")], [pad(c.M), t("cMins")], [pad(c.S), t("cSecs")]] as const).map(([v, l]) => (
                <div key={l} className="px-2">
                  <div className="font-display text-[clamp(1.8rem,7vw,2.8rem)] leading-none text-ink tabular-nums"><Flip v={v} /></div>
                  <div className="mt-2 text-xs text-muted">{l}</div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- invitation ---------------- */
function Invitation() {
  const { t, p, lang } = useI18n();
  const script = useScript(), name = `${script} text-ink ${lang === "en" ? "text-[clamp(3.6rem,11vw,5.4rem)]" : "text-[clamp(2.2rem,7vw,3.4rem)]"}`;
  return (
    <section id="invite" className="gutter py-20">
      <Reveal className="mx-auto max-w-2xl px-2 text-center">
        <p className="mx-auto max-w-xl text-xs leading-relaxed text-muted">{MANTRAS.map((m) => `॥ ${p(m)} ॥`).join("  ")}</p>
        <h2 className="font-display mt-6 text-[clamp(1.6rem,4.5vw,2.2rem)] font-medium text-ink"><span className="text-gold">卐</span> {t("letterTitle")} <span className="text-gold">卐</span></h2>
        <Divider />
        <p className="font-display text-lg">{t("dear")}</p>
        <p className="mx-auto mt-4 max-w-[60ch] text-muted">{t("p1")}</p>
        <p className="mt-5 text-muted">{t("brideFrom")}</p>
        <p className="font-medium">{t("brideParents")}</p>
        <p className={`${name} mt-6`}>{t("brideFull")}</p>
        <p className="font-display my-2 text-xl text-gold italic">{t("weds")}</p>
        <p className={`${name} mb-6`}>{t("groomFull")}</p>
        <p className="text-muted">{t("groomFrom")}</p>
        <p className="font-medium">{t("groomParents")}</p>
        <p className="mx-auto mt-6 max-w-[60ch] text-muted">{t("p2")}</p>
      </Reveal>
    </section>
  );
}

/* ---------------- photo glimpse ---------------- */
const PHOTOS = [
  { name: "couple-mirror", rot: -6, pos: "50% 30%" },
  { name: "couple-collage", rot: 0, pos: "50% 45%" },
  { name: "couple-painting", rot: 6, pos: "50% 35%" },
];

function Gallery() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i! + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i! + PHOTOS.length - 1) % PHOTOS.length);
    };
    addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <section className="gutter overflow-hidden py-20">
      <Title kicker={t("galleryKicker")} title={t("galleryTitle")} />
      <div className="mx-auto flex max-w-4xl items-center justify-center">
        {PHOTOS.map((ph, i) => (
          <motion.button key={ph.name} type="button" onClick={() => setOpen(i)} aria-label={`${t("galleryTitle")} ${i + 1}`}
            initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: ph.rot }} viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.15 * i, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            whileHover={{ rotate: 0, zIndex: 20, y: -10 }} whileTap={{ scale: 0.97 }}
            className={`relative cursor-pointer bg-[#fffdf8] p-2 pb-8 shadow-[0_24px_50px_-24px_rgba(77,68,55,.6)] sm:p-3 sm:pb-12 ${i === 1 ? "z-10 w-[40%] max-w-[300px]" : "w-[34%] max-w-[250px]"} ${i === 0 ? "-mr-6 sm:-mr-10" : i === 2 ? "-ml-6 sm:-ml-10" : ""}`}>
            <img src={asset("photos", ph.name)} alt="Ashwika and Chirag" loading="lazy" draggable={false}
              className="aspect-[3/4] w-full object-cover select-none" style={{ objectPosition: ph.pos }} />
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-14 -translate-x-1/2 rotate-[-4deg] bg-sage/45" />
          </motion.button>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted">{t("galleryHint")}</p>
      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] grid cursor-zoom-out place-items-center bg-ink/85 p-4 backdrop-blur-sm" role="dialog" aria-modal>
            <motion.img key={open} src={asset("photos", PHOTOS[open].name)} alt="Ashwika and Chirag"
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.35 }}
              onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % PHOTOS.length); }}
              className="max-h-[85vh] max-w-full cursor-pointer rounded-xl border-4 border-white object-contain shadow-2xl" />
            <div className="absolute bottom-6 flex gap-2">
              {PHOTOS.map((_, i) => <span key={i} className={`h-2 w-2 rounded-full ${i === open ? "bg-white" : "bg-white/40"}`} />)}
            </div>
            <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute top-4 right-4 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/15 text-2xl text-white">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- events ---------------- */
const EVENT_ART: Record<string, string> = {
  "Sagai": "rings", "Lagna Lakhvanu Muhurat": "scroll", "Ganesh Sthapana": "ganesh", "Mandap Muhurat": "mandap", "Raas Garba": "garba",
  "Grah Shanti": "havan", "Mameru": "gift", "Jaan Aagman": "dhol", "Hasta Melap": "hands", "Dinner": "dinner", "Kanya Viday": "doli",
};

function Events() {
  const { t, p, d, lang } = useI18n();
  const script = useScript();
  const now = Date.now();
  const [day, setDay] = useState<1 | 2>(now > evStart(EVENTS[4]).getTime() ? 2 : 1);
  const next = EVENTS.find((e) => evStart(e).getTime() + e.dur * 60000 > now);
  return (
    <section id="events" className="gutter py-20">
      <div className="mx-auto max-w-3xl">
        <Title kicker={t("eventsKicker")} title={t("eventsTitle")} />
        <div role="tablist" className="mx-auto flex w-fit rounded-full border border-line bg-[#fffdf8]/80 p-1">
          {([1, 2] as const).map((n) => (
            <button key={n} type="button" role="tab" aria-selected={day === n} onClick={() => setDay(n)}
              className={`relative cursor-pointer rounded-full px-5 py-2 transition-colors sm:px-7 ${day === n ? "text-[#f4efe4]" : "text-muted hover:text-ink"}`}>
              {day === n && <motion.span layoutId="daytab" className="absolute inset-0 rounded-full bg-green" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{t(n === 1 ? "sat" : "sun")} · {d(n === 1 ? 23 : 24)}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={day} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
            <div className="mx-auto mt-8 flex max-w-[260px] items-center gap-4">
              <span aria-hidden className="h-px flex-1 bg-line" />
              <span className="font-display gold-script text-6xl leading-none font-medium">{d(day === 1 ? 23 : 24)}</span>
              <span aria-hidden className="h-px flex-1 bg-line" />
            </div>
            <p className="font-display mt-3 text-center text-lg text-ink">{p(DAYS[day].full)}</p>
            <p className="mt-1 text-center text-sm text-muted">{t(DAYS[day].venue)}</p>
            <ul className="mx-auto mt-10 grid max-w-[340px] gap-7 sm:max-w-none sm:grid-cols-2">
              {EVENTS.filter((e) => e.day === day).map((e, i, all) => {
                const title = p(e.t), isNext = !!next && evStart(e).getTime() === evStart(next).getTime(), art = EVENT_ART[e.t[2]];
                return (
                  <motion.li key={e.t[2]} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: 0.08 * (i % 2), duration: 0.6 }}
                    className={`arch-card flex flex-col items-center px-6 pt-9 pb-7 text-center ${all.length % 2 && i === all.length - 1 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-14px)]" : ""}`}>
                    {art in ICONS ? <Icon name={art} /> : <Art name={art} className="h-24 w-28 text-[#a07c35]" />}
                    {isNext && <span className="mt-3 rounded-full bg-green px-3 py-0.5 text-xs text-[#f4efe4]">{t("next")}</span>}
                    <p className={`mt-3 text-muted ${lang === "en" ? "text-[13px] tracking-[.14em]" : "text-base"}`}>{fmtEvent(e, lang)}</p>
                    <h3 className={`${script} mt-1 text-ink ${lang === "en" ? "text-[2.4rem]" : "text-2xl"}`}>{title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p(e.x)}</p>
                    {e.more && <ul className="mt-3 border-t border-line pt-3 text-sm text-ink">{e.more.map((r) => <li key={r[2]}>{p(r)}</li>)}</ul>}
                    <a href={gcalUrl(`${title} · ${t("bride")} & ${t("groom")}`, evStart(e), e.dur, DAYS[e.day].loc, p(e.x))} target="_blank" rel="noopener"
                      className="mt-auto pt-4 text-sm text-green underline decoration-green/40 underline-offset-4 hover:decoration-green">+ {t("addCal")}</a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------------- addresses with QR codes ---------------- */
function QR({ url, label }: { url: string; label: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#2f4635", light: "#ffffff" } }).then(setSvg).catch(() => setSvg(""));
  }, [url]);
  return (
    <div role="img" aria-label={label}
      className="mx-auto h-44 w-44 rounded-lg border border-line bg-white p-2.5 [&_svg]:h-full [&_svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }} />
  );
}

function Venue() {
  const { t, d } = useI18n();
  const places = [
    { label: t("wadiLabel"), when: `${t("sat")}, ${d(23)} ${t("month")}`, name: t("wadiName"), addr: t("wadiAddr"), url: WADI_MAPS_URL, art: "garba" },
    { label: t("lawnLabel"), when: `${t("sun")}, ${d(24)} ${t("month")}`, name: t("lawnName"), addr: t("lawnAddr"), url: LAWN_MAPS_URL, art: "hands" },
  ];
  return (
    <section id="venue" className="gutter py-20 text-center">
      <Title kicker={t("addrKicker")} title={t("addrTitle")} />
      <p className="-mt-2 mb-10 text-sm text-muted">{t("scanHint")}</p>
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
        {places.map((pl, i) => (
          <Reveal key={pl.url} delay={i * 0.12} className="arch-card flex flex-col items-center px-6 pt-14 pb-10">
            <Art name={pl.art} className="h-20 w-20 text-[#a07c35]" />
            <p className="kicker mt-4">{pl.label}</p>
            <p className="mt-1 text-sm text-ink">{pl.when}</p>
            <p className="font-display mt-2 text-2xl font-medium text-ink">{pl.name}</p>
            <p className="mt-2 max-w-xs text-sm text-muted">{pl.addr}</p>
            <div className="mt-auto pt-6"><QR url={pl.url} label={`QR: ${pl.name}`} /></div>
            <a href={pl.url} target="_blank" rel="noopener" className="btn btn-green mt-6">{t("openMaps")}</a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- footer & music ---------------- */
function Footer() {
  const { t, p, d } = useI18n();
  return (
    <footer className="gutter relative pt-10 pb-16 text-center">
      <Divider />
      <p className="kicker">{t("hostTitle")}</p>
      <p className="font-display mt-3 text-xl font-medium text-ink">{t("host1")}</p>
      <p className="font-display text-xl font-medium text-ink">{t("host2")}</p>
      <p className="kicker mt-10">{t("firmTitle")}</p>
      <div className="mx-auto mt-4 grid max-w-2xl gap-8 px-2 sm:grid-cols-2">
        {FIRMS.map((f) => (
          <div key={f.name[2]}>
            <p className="font-display text-lg font-medium text-ink">{p(f.name)}</p>
            <p className="mx-auto mt-1 max-w-xs text-sm text-muted">{p(f.addr)}</p>
            {f.phones.map((ph) => (
              <a key={ph.no} href={`tel:+91${ph.no.replace(/\s/g, "")}`} className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-line bg-[#fffdf8]/70 px-4 py-1.5 text-sm text-ink no-underline transition hover:border-green">
                <span className="text-muted">{t("mobile")}</span><b className="font-medium">{p(ph.who)}</b><span className="whitespace-nowrap text-green">{d(ph.no)}</span>
              </a>
            ))}
          </div>
        ))}
      </div>
      <Divider />
      <Monogram className="h-36 w-36 text-ink" />
      <p className="font-script mt-2 text-4xl text-ink">Ashwika &amp; Chirag</p>
    </footer>
  );
}

function MusicButton() {
  const { t } = useI18n();
  const st = useSyncExternalStore(subscribeMusic, musicSnapshot);
  return (
    <button type="button" onClick={() => (st.on ? stopMusic() : startMusic(0))} aria-pressed={st.on} aria-label={st.on ? t("musicOn") : t("musicOff")}
      className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[calc(16px+env(safe-area-inset-bottom))] z-40 grid h-12 w-12 cursor-pointer place-items-center rounded-xl bg-green text-lg text-[#f4efe4] shadow-[0_10px_24px_-10px_rgba(47,70,53,.8)]">
      {st.on ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {[0, 1, 2].map((i) => <motion.span key={i} className="w-[3px] rounded-full bg-[#f4efe4]" animate={{ height: ["30%", "100%", "40%", "80%", "30%"] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />)}
        </span>
      ) : <span aria-hidden>♪</span>}
    </button>
  );
}

function seen() { try { return sessionStorage.getItem("ac-open") === "1"; } catch { return false; } }

export function Site() {
  const [open, setOpen] = useState(seen);
  useEffect(() => { document.body.style.overflow = open ? "" : "hidden"; }, [open]);
  const onOpen = () => { try { sessionStorage.setItem("ac-open", "1"); } catch { /* ignore */ } setOpen(true); };
  return (
    <>
      {!open && <Cover onOpen={onOpen} />}
      <Header />
      <main>
        <Hero />
        <div className="relative">
          <Vines />
          <div className="relative z-[1]">
            <Invitation />
            <Gallery />
            <Events />
            <Venue />
            <Footer />
          </div>
        </div>
      </main>
      <MusicButton />
    </>
  );
}
