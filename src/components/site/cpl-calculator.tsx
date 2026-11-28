"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryBenchmarks } from "@/lib/marketing/resources";
import { cn } from "@/lib/utils";

const MIN_BUDGET = 300;
const MAX_BUDGET = 20000;
const DAYS = 30;

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const rupees = (n: number) => `₹${inr.format(Math.round(n))}`;
const count = (n: number) => inr.format(Math.round(n));

function compactRupees(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(n >= 1e8 ? 0 : 1)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(n >= 1e6 ? 0 : 1)} L`;
  return rupees(n);
}

export function CplCalculator() {
  const ids = useId();
  const [industryId, setIndustryId] = useState(industryBenchmarks[0].id);
  const [budget, setBudget] = useState(1000);
  const industry =
    industryBenchmarks.find((item) => item.id === industryId) ??
    industryBenchmarks[0];
  const [closeRate, setCloseRate] = useState(industry.closeRate);
  const [dealValue, setDealValue] = useState(industry.dealValue);

  const pickIndustry = (id: string) => {
    const next = industryBenchmarks.find((item) => item.id === id);
    if (!next) return;
    setIndustryId(id);
    setCloseRate(next.closeRate);
    setDealValue(next.dealValue);
  };

  const spend = budget * DAYS;
  const leadsLow = spend / industry.cplHigh;
  const leadsHigh = spend / industry.cplLow;
  const customersLow = (leadsLow * closeRate) / 100;
  const customersHigh = (leadsHigh * closeRate) / 100;
  const revenueLow = customersLow * dealValue;
  const revenueHigh = customersHigh * dealValue;
  const roasLow = revenueLow / spend;
  const roasHigh = revenueHigh / spend;

  const fill = ((budget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;

  return (
    <div className="grid overflow-hidden rounded-[1.5rem] border border-white/10 bg-card/70 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <div className="p-6 sm:p-8">
        <fieldset>
          <legend className="text-sm font-bold text-ink">
            <span className="text-brand-soft">1.</span> Choose your industry
          </legend>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {industryBenchmarks.map((item) => (
              <label
                key={item.id}
                className={cn(
                  "flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-[0.8rem] leading-tight font-semibold transition-colors has-focus-visible:ring-2 has-focus-visible:ring-brand/60",
                  item.id === industryId
                    ? "border-brand bg-brand/15 text-ink"
                    : "border-white/10 bg-white/[0.03] text-subtle hover:border-white/25 hover:text-ink",
                )}
              >
                <input
                  type="radio"
                  name={`${ids}-industry`}
                  value={item.id}
                  checked={item.id === industryId}
                  onChange={() => pickIndustry(item.id)}
                  className="sr-only"
                />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-8">
          <div className="flex items-baseline justify-between gap-4">
            <label
              htmlFor={`${ids}-budget`}
              className="text-sm font-bold text-ink"
            >
              <span className="text-brand-soft">2.</span> Daily Meta budget
            </label>
            <span className="font-display text-2xl font-extrabold text-ink">
              {rupees(budget)}
              <span className="text-sm font-semibold text-subtle">/day</span>
            </span>
          </div>
          <input
            id={`${ids}-budget`}
            type="range"
            min={MIN_BUDGET}
            max={MAX_BUDGET}
            step={100}
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full accent-brand"
            style={{
              background: `linear-gradient(to right, var(--brand) ${fill}%, rgba(255,255,255,0.1) ${fill}%)`,
            }}
          />
          <div className="mt-2 flex justify-between text-xs text-faint">
            <span>{rupees(MIN_BUDGET)}</span>
            <span>{rupees(MAX_BUDGET)}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <NumberField
            id={`${ids}-deal`}
            label="Average sale value"
            prefix="₹"
            value={dealValue}
            min={0}
            onChange={setDealValue}
          />
          <NumberField
            id={`${ids}-close`}
            label="Leads that become customers"
            suffix="%"
            value={closeRate}
            min={0}
            max={100}
            onChange={setCloseRate}
          />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-faint">
          Pre-filled with typical values for {industry.label}. Change them to
          match your business.
        </p>
      </div>

      <div
        aria-live="polite"
        className="border-t border-white/10 bg-linear-to-br from-brand/15 via-brand/5 to-transparent p-6 sm:p-8 lg:border-t-0 lg:border-l"
      >
        <p className="text-sm font-bold text-ink">
          <span className="text-brand-soft">3.</span> Your estimated monthly
          pipeline
        </p>

        <div className="mt-5 rounded-2xl border border-white/10 bg-background/60 p-5">
          <p className="text-xs font-bold tracking-[0.12em] text-faint uppercase">
            WhatsApp leads per month
          </p>
          <p className="mt-2 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            {count(leadsLow)}–{count(leadsHigh)}
          </p>
          <p className="mt-1 text-sm text-subtle">
            at {rupees(industry.cplLow)}–{rupees(industry.cplHigh)} Cost Per
            Lead
          </p>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3">
          <Stat label="Monthly ad spend" value={rupees(spend)} />
          <Stat
            label="New customers"
            value={`${count(customersLow)}–${count(customersHigh)}`}
          />
          <Stat
            label="Projected revenue"
            value={`${compactRupees(revenueLow)}–${compactRupees(revenueHigh)}`}
          />
          <Stat
            label="Return on ad spend"
            value={`${roasLow.toFixed(1)}x–${roasHigh.toFixed(1)}x`}
          />
        </dl>

        <Link
          href="/login"
          className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-display font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          Start from {rupees(budget)}/day
          <ArrowRight size={17} aria-hidden />
        </Link>
        <p className="mt-3 text-center text-xs leading-relaxed text-faint">
          Estimates only, based on typical Meta lead costs for your industry.
          Actual results depend on your offer, location and follow-up speed.
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-background/40 p-4">
      <dt className="text-xs text-subtle">{label}</dt>
      <dd className="mt-1 font-display text-lg font-extrabold text-ink">
        {value}
      </dd>
    </div>
  );
}

function NumberField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  min,
  max,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold text-subtle">
        {label}
      </label>
      <div className="mt-1.5 flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-3.5 transition-colors focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15">
        {prefix && <span className="text-sm text-faint">{prefix}</span>}
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={Number.isFinite(value) ? value : ""}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (!Number.isFinite(next)) return;
            onChange(Math.min(max ?? Infinity, Math.max(min ?? 0, next)));
          }}
          className="w-full min-w-0 bg-transparent px-1.5 py-2.5 text-base font-semibold text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {suffix && <span className="text-sm text-faint">{suffix}</span>}
      </div>
    </div>
  );
}
