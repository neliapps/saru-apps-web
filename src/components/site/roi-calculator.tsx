"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useDictionary } from "@/i18n/DictionaryProvider";
import { signupUrl } from "@/i18n/signup";
import { ArrowLink, Label } from "../home/primitives";
import { ASSUMPTIONS, PLANS, STORE_FEES_PER_MONTH, estimateRoi, roiContent, type PlanKey } from "@/content/roi";

const SALES_MIN = 1000;
const SALES_MAX = 300000;

// The sales slider is logarithmic, so small and big stores both have room to move it
const toSlider = (sales: number) =>
  Math.round((1000 * Math.log(Math.min(Math.max(sales, SALES_MIN), SALES_MAX) / SALES_MIN)) / Math.log(SALES_MAX / SALES_MIN));
const fromSlider = (v: number) => {
  const raw = SALES_MIN * Math.pow(SALES_MAX / SALES_MIN, v / 1000);
  const step = raw < 10000 ? 100 : raw < 100000 ? 500 : 1000;
  return Math.round(raw / step) * step;
};

const numberInput =
  "w-24 bg-transparent text-right text-[16px] font-bold tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

function Field({
  id,
  label,
  hint,
  value,
  onValue,
  slider,
  prefix,
  suffix,
  extra,
}: {
  id: string;
  label: string;
  hint: string;
  value: number;
  onValue: (n: number) => void;
  slider: { min: number; max: number; step: number; value: number; onSlide: (n: number) => void };
  prefix?: string;
  suffix?: string;
  extra?: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-semibold">
          {label}
        </label>
        <span className="flex items-baseline gap-1 rounded-lg border border-card-light-border bg-white px-3 py-1.5">
          {prefix && <span className="text-[14px] font-semibold">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={0}
            value={Number.isFinite(value) ? value : ""}
            onChange={(e) => onValue(Math.max(0, Number(e.target.value) || 0))}
            className={numberInput}
          />
          {suffix && <span className="text-[14px] font-semibold">{suffix}</span>}
        </span>
      </div>
      <input
        type="range"
        aria-label={label}
        min={slider.min}
        max={slider.max}
        step={slider.step}
        value={slider.value}
        onChange={(e) => slider.onSlide(Number(e.target.value))}
        className="mt-4 w-full accent-accent"
      />
      <p className="mt-1 text-[13px] italic leading-[1.45]">{hint}</p>
      {extra}
    </div>
  );
}

function Assumption({
  label,
  display,
  source,
  href,
  sourceLabel,
  slider,
}: {
  label: string;
  display: string;
  source: string;
  href: string;
  sourceLabel: string;
  slider: { min: number; max: number; step: number; value: number; onSlide: (n: number) => void };
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[15px] font-semibold">{label}</p>
        <p className="text-[16px] font-bold tabular-nums">{display}</p>
      </div>
      <input
        type="range"
        aria-label={label}
        min={slider.min}
        max={slider.max}
        step={slider.step}
        value={slider.value}
        onChange={(e) => slider.onSlide(Number(e.target.value))}
        className="mt-3 w-full accent-accent"
      />
      <p className="mt-1 text-[13px] italic leading-[1.45]">
        {source}{" "}
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold not-italic underline underline-offset-2">
            {sourceLabel}
          </a>
        )}
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[14px] font-semibold">{label}</dt>
      <dd className="mt-1 font-display text-[clamp(24px,2.4vw,32px)] font-bold leading-none tracking-[-0.03em] tabular-nums">{value}</dd>
    </div>
  );
}

/** How much a store gets back from its app, from its own numbers. On the home it brings its own section. */
export function RoiCalculator({ asSection = false }: { asSection?: boolean }) {
  const { dict, locale } = useDictionary();
  const t = roiContent[locale];
  const [sales, setSales] = useState(12000);
  const [ticket, setTicket] = useState(40);
  const [margin, setMargin] = useState(40);
  const [mobileShare, setMobileShare] = useState(ASSUMPTIONS.mobileShare * 100);
  const [adoption, setAdoption] = useState(ASSUMPTIONS.adoption * 100);
  const [multiplier, setMultiplier] = useState(ASSUMPTIONS.multiplier);
  // null follows the recommendation as the numbers change
  const [plan, setPlan] = useState<PlanKey | null>(null);

  const r = estimateRoi({
    sales,
    ticket,
    margin: margin / 100,
    mobileShare: mobileShare / 100,
    adoption: adoption / 100,
    multiplier,
    plan,
  });

  const fmt = new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "es-AR", { maximumFractionDigits: 0 });
  const usd = (n: number) => `US$${fmt.format(Math.round(n))}`;
  const pays = r.net > 0;
  const roiPercent = Math.round(r.roi * 100);
  const roiText = t.percent(`${roiPercent > 0 ? "+" : roiPercent < 0 ? "−" : ""}${fmt.format(Math.abs(roiPercent))}`);

  const content = (
    <div id="calculadora" className="scroll-mt-[120px]">
      <div className="mx-auto max-w-3xl text-center">
        <Label>{t.label}</Label>
        <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,64px)] font-bold leading-[1.04] tracking-[-0.04em]">
          {t.title}{" "}
          <span className="inline-block">
            <em className="accent pr-[0.04em]">{t.accent}</em>
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[clamp(17px,1.4vw,20px)] italic leading-[1.5]">{t.subtitle}</p>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-8 rounded-[30px] border border-card-light-border bg-card-light p-8 md:p-10 lg:col-span-5">
          <Field
            id="roi-sales"
            label={t.inputs.sales.label}
            hint={t.inputs.sales.hint}
            prefix="US$"
            value={sales}
            onValue={setSales}
            slider={{ min: 0, max: 1000, step: 1, value: toSlider(sales), onSlide: (v) => setSales(fromSlider(v)) }}
            extra={<p className="mt-2 text-[13px] font-semibold">{t.inputs.orders(fmt.format(Math.round(r.orders)))}</p>}
          />
          <Field
            id="roi-ticket"
            label={t.inputs.ticket.label}
            hint={t.inputs.ticket.hint}
            prefix="US$"
            value={ticket}
            onValue={setTicket}
            slider={{ min: 5, max: 300, step: 1, value: Math.min(Math.max(ticket, 5), 300), onSlide: setTicket }}
          />
          <Field
            id="roi-margin"
            label={t.inputs.margin.label}
            hint={t.inputs.margin.hint}
            suffix="%"
            value={margin}
            onValue={(n) => setMargin(Math.min(n, 100))}
            slider={{ min: 5, max: 90, step: 1, value: Math.min(Math.max(margin, 5), 90), onSlide: setMargin }}
          />
        </div>

        <div aria-live="polite" className="flex flex-col rounded-[30px] bg-ink p-8 text-white md:p-10 lg:col-span-7">
          <p className="text-[15px] font-semibold">{t.results.roi}</p>
          <p className="mt-2 font-display text-[clamp(56px,7vw,96px)] font-extrabold leading-none tracking-[-0.05em] tabular-nums">
            {roiText}
          </p>
          {!pays && (
            <p className="mt-4 max-w-md text-[15px] leading-[1.55]">
              {t.results.notYet} {r.breakEvenSales !== null && t.results.breakEven(usd(r.breakEvenSales))}
            </p>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line-dark pt-8">
            <Stat label={t.results.extraSales} value={usd(r.extraSales)} />
            <Stat label={t.results.extraOrders} value={fmt.format(Math.round(r.extraOrders))} />
            <Stat label={t.results.net} value={`${r.net < 0 ? "−" : ""}${usd(Math.abs(r.net))}`} />
            <Stat label={t.results.payback} value={r.paybackDays !== null ? t.results.days(r.paybackDays) : "—"} />
          </dl>

          <div className="mt-8 border-t border-line-dark pt-6">
            <p className="text-[14px] font-semibold">{t.results.plan}</p>
            <div role="group" aria-label={t.results.plan} className="mt-3 flex flex-wrap gap-2">
              {PLANS.map((p) => {
                const active = p.key === r.plan.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlan(p.key)}
                    className={`min-h-[40px] rounded-lg border px-4 text-[14px] font-semibold transition-colors ${
                      active ? "border-white bg-white text-ink" : "border-line-dark text-white hover:border-white"
                    }`}
                  >
                    {p.name}
                    {p.key === r.recommended.key && <span className="font-normal italic"> · {t.results.recommended}</span>}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[14px] italic leading-[1.5]">
              {t.results.cost(r.plan.name, usd(r.plan.price), usd(STORE_FEES_PER_MONTH), usd(r.cost))}
            </p>
            {r.beyondScale && <p className="mt-2 text-[14px] italic leading-[1.5]">{t.results.enterprise}</p>}
          </div>

          <div className="mt-auto pt-6">
            <ArrowLink href={signupUrl(locale)}>{dict.cta.ctaPrimary}</ArrowLink>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-5 max-w-3xl text-center text-[13px] italic leading-[1.5]">{t.results.note}</p>

      <details className="group mt-8 rounded-[30px] border border-card-light-border bg-card-light p-8 md:p-10">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
          {t.how.title}
          <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" strokeWidth={2} aria-hidden="true" />
        </summary>
        <p className="mt-6 max-w-3xl text-[15px] leading-[1.6]">{t.how.formula}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <Assumption
            label={t.how.mobile.label}
            display={t.percent(fmt.format(mobileShare))}
            source={t.how.mobile.source}
            href={t.how.mobile.href}
            sourceLabel={t.how.source}
            slider={{ min: 30, max: 95, step: 1, value: mobileShare, onSlide: setMobileShare }}
          />
          <Assumption
            label={t.how.adoption.label}
            display={t.percent(fmt.format(adoption))}
            source={t.how.adoption.source}
            href={t.how.adoption.href}
            sourceLabel={t.how.source}
            slider={{ min: 1, max: 30, step: 1, value: adoption, onSlide: setAdoption }}
          />
          <Assumption
            label={t.how.multiplier.label}
            display={t.how.times(new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "es-AR", { maximumFractionDigits: 1 }).format(multiplier))}
            source={t.how.multiplier.source}
            href={t.how.multiplier.href}
            sourceLabel={t.how.source}
            slider={{ min: 1, max: 4, step: 0.1, value: multiplier, onSlide: setMultiplier }}
          />
        </div>
        <p className="mt-8 max-w-3xl text-[15px] leading-[1.6]">
          {t.how.fees} {t.how.recommendation}
        </p>
      </details>
    </div>
  );

  if (!asSection) return content;
  return (
    <section className="section-light grain overflow-hidden border-t border-line-light py-28 md:py-40">
      <div className="relative mx-auto max-w-[1280px] px-6">{content}</div>
    </section>
  );
}
