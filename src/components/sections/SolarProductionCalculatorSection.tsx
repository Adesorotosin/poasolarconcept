"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BatteryCharging,
  Calculator,
  CircleHelp,
  House,
  Plus,
  RotateCcw,
  Sun,
  Zap,
} from "lucide-react";
import Link from "next/link";
import WeatherForecastPanel from "./WeatherForecastPanel";
import SolarSystemRecommendation from "./SolarSystemRecommendation";

type Appliance = {
  id: string;
  name: string;
  watts: number;
  quantity: number;
  hours: number;
  backupHours: number;
  backup: boolean;
  custom?: boolean;
};

const applianceCatalog: Appliance[] = [
  { id: "fan", name: "Fan", watts: 65, quantity: 2, hours: 8, backupHours: 8, backup: true },
  { id: "bulb", name: "Bulbs", watts: 10, quantity: 6, hours: 6, backupHours: 6, backup: true },
  { id: "water-heater", name: "Water heater", watts: 2500, quantity: 0, hours: 1, backupHours: 1, backup: false },
  { id: "refrigerator", name: "Refrigerator", watts: 250, quantity: 1, hours: 10, backupHours: 8, backup: true },
  { id: "washing-machine", name: "Washing machine", watts: 500, quantity: 0, hours: 1, backupHours: 1, backup: false },
  { id: "television", name: "Television", watts: 150, quantity: 1, hours: 5, backupHours: 5, backup: true },
  { id: "air-conditioner", name: "Air conditioner", watts: 1200, quantity: 0, hours: 6, backupHours: 6, backup: false },
  { id: "wifi", name: "Wi-Fi", watts: 15, quantity: 1, hours: 12, backupHours: 12, backup: true },
  { id: "iron", name: "Iron", watts: 1200, quantity: 0, hours: 1, backupHours: 1, backup: false },
  { id: "phone", name: "Phone charger", watts: 10, quantity: 2, hours: 3, backupHours: 3, backup: true },
  { id: "laptop", name: "Laptop", watts: 65, quantity: 1, hours: 5, backupHours: 5, backup: true },
  { id: "pressure-pump", name: "Pressure pump", watts: 500, quantity: 0, hours: 1, backupHours: 1, backup: false },
  { id: "microwave", name: "Microwave", watts: 1000, quantity: 0, hours: 0.5, backupHours: 0.5, backup: false },
  { id: "water-pump", name: "Water pump", watts: 750, quantity: 0, hours: 1, backupHours: 1, backup: false },
  { id: "freezer", name: "Freezer", watts: 200, quantity: 0, hours: 8, backupHours: 8, backup: false },
  { id: "home-theatre", name: "Home theatre", watts: 1000, quantity: 0, hours: 3, backupHours: 3, backup: false },
  { id: "decoder", name: "Decoder", watts: 50, quantity: 1, hours: 5, backupHours: 5, backup: true },
];

const inputClass =
  "mt-2 h-11 w-full rounded-xl border border-[#E5DDD5] bg-white px-3 text-sm text-[#211914] outline-none focus:border-[#C86D44] focus:ring-2 focus:ring-[#C86D44]/15";

const number = (value: number, digits = 1) =>
  value.toLocaleString("en-NG", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

export default function SolarProductionCalculatorSection() {
  const [tab, setTab] = useState<"calculator" | "weather">("calculator");
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [appliances, setAppliances] = useState<Appliance[]>(applianceCatalog);
  const [backupHours, setBackupHours] = useState(8);
  const [sunHours, setSunHours] = useState(4.5);
  const [allContinuously, setAllContinuously] = useState(false);
  const [monthlySpend, setMonthlySpend] = useState("");
  const [offsetShare, setOffsetShare] = useState(70);
  const [customName, setCustomName] = useState("");
  const [customWatts, setCustomWatts] = useState("100");

  const selected = appliances.filter((item) => item.quantity > 0);
  const totals = useMemo(() => {
    const active = appliances.filter((item) => item.quantity > 0);
    const backup = active.filter((item) => item.backup);
    const backupAppliances = backup;
    const backupLoad = backupAppliances.reduce(
      (sum, item) => sum + item.watts * item.quantity,
      0,
    );
    const backupEnergy = backupAppliances.reduce(
      (sum, item) => sum + item.watts * item.quantity * item.backupHours,
      0,
    ) / 1000;
    const peakLoad = active.reduce(
      (sum, item) => sum + item.watts * item.quantity,
      0,
    );
    const dailyWh = active.reduce(
      (sum, item) =>
        sum + item.watts * item.quantity * (allContinuously ? 24 : item.hours),
      0,
    );
    const dailyEnergy = dailyWh / 1000;
    // Indicative inverter sizing assumes 0.8 power factor and 25% design headroom.
    const inverterKva = backupLoad > 0
      ? Math.max(1, Math.ceil(((backupLoad / 0.8) * 1.25) / 500) / 2)
      : 0;
    // Nominal battery capacity is based on each backed-up appliance's outage runtime,
    // allowing for 80% depth of discharge and 90% inverter efficiency.
    const batteryKwh = backupEnergy / (0.8 * 0.9);
    // PV array estimate allows for 80% overall system performance.
    const panelKw = dailyEnergy / (Math.max(2, sunHours) * 0.8);
    const panelCount = dailyEnergy > 0 ? Math.ceil((panelKw * 1000) / 550) : 0;
    return {
      activeCount: active.length,
      peakLoad,
      backupLoad,
      backupEnergy,
      dailyEnergy,
      inverterKva,
      batteryKwh,
      panelKw,
      panelCount,
    };
  }, [appliances, allContinuously, backupHours, sunHours]);

  const spend = Math.max(0, Number(monthlySpend) || 0);
  const estimatedSavings = spend * (offsetShare / 100);

  function updateAppliance(
    id: string,
    key: "quantity" | "hours" | "watts",
    value: number,
  ) {
    const max = key === "quantity" ? 30 : key === "hours" ? 24 : 20000;
    setAppliances((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, [key]: Math.max(0, Math.min(max, value)) }
          : item,
      ),
    );
  }

  function toggleBackup(id: string, checked: boolean) {
    setAppliances((current) =>
      current.map((item) => item.id === id ? { ...item, backup: checked } : item),
    );
  }

  function addCustomAppliance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = customName.trim();
    const watts = Number(customWatts);
    if (!name || !Number.isFinite(watts) || watts <= 0) return;
    setAppliances((current) => [
      ...current,
      {
        id: `custom-${Date.now()}`,
        name,
        watts: Math.min(20000, watts),
        quantity: 1,
        hours: 2,
        backupHours: 2,
        backup: true,
        custom: true,
      },
    ]);
    setCustomName("");
    setCustomWatts("100");
  }

  function clearAll() {
    setAppliances((current) =>
      current.map((item) => ({ ...item, quantity: 0, backup: false })),
    );
  }

  const quoteText = [
    "Hello POA Solar Concept, please review my solar system estimate.",
    "",
    ...selected.map(
      (item) =>
        `${item.name}: ${item.quantity} × ${item.watts}W; ${allContinuously ? 24 : item.hours} hours/day; ${item.backup ? "included in backup" : "daily use only"}`,
    ),
    "",
    `Peak selected load: ${number(totals.peakLoad / 1000, 2)} kW`,
    `Backup load: ${number(totals.backupLoad / 1000, 2)} kW`,
    `Daily energy: ${number(totals.dailyEnergy, 2)} kWh`,
    `Maximum backup window: ${backupHours} hours`,
    `Estimated backup energy: ${number(totals.backupEnergy, 2)} kWh`,
    ...selected.filter((item) => item.backup).map((item) => `  ${item.name} backup runtime: ${item.backupHours} hours/day`),
    `Peak sunlight assumption: ${number(sunHours, 1)} hours/day`,
    `Indicative inverter: ${number(totals.inverterKva, 1)} kVA (0.8 power factor, 25% headroom assumption)`,
    `Indicative battery: ${number(totals.batteryKwh, 1)} kWh nominal`,
    `Indicative solar array: ${number(totals.panelKw, 2)} kWp (${totals.panelCount} × 550W panels)`,
    spend > 0
      ? `Monthly grid/generator spend: ₦${spend.toLocaleString("en-NG")}; assumed offset: ${offsetShare}%; illustrative monthly value: ₦${Math.round(estimatedSavings).toLocaleString("en-NG")}`
      : "",
    "",
    "Please confirm the appropriate system design, site requirements and quotation.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="calculator" className="bg-[#F7F3EE] py-20 text-[#14110F] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-[#C86D44] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A4E32]">
            PLAN YOUR POWER
          </p>
          <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[3.35rem]">
            A clearer picture of your solar needs.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#6B625B] sm:text-base">
            Choose what you use, tell us what must stay on during an outage, and explore an indicative system recommendation.
          </p>
        </div>

        <div className="mb-6 flex rounded-full border border-[#E3DAD0] bg-white p-1.5 sm:inline-flex">
          <button type="button" onClick={() => setTab("calculator")} aria-pressed={tab === "calculator"} className={`flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition sm:flex-none sm:px-7 sm:text-sm ${tab === "calculator" ? "bg-[#B55E37] text-white" : "text-[#6B625B] hover:text-[#9E5634]"}`}>
            <Calculator className="h-4 w-4" /> Solar calculator
          </button>
          <button type="button" onClick={() => setTab("weather")} aria-pressed={tab === "weather"} className={`flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition sm:flex-none sm:px-7 sm:text-sm ${tab === "weather" ? "bg-[#B55E37] text-white" : "text-[#6B625B] hover:text-[#9E5634]"}`}>
            <Sun className="h-4 w-4" /> Weather forecast
          </button>
        </div>

        {tab === "calculator" ? (
          <div>
            <div className="mb-5 grid grid-cols-3 gap-2">
              {[{ step: 1, label: "Appliances" }, { step: 2, label: "Backup" }, { step: 3, label: "Recommendation" }].map((item) => (
                <button key={item.step} type="button" onClick={() => item.step <= currentStep && setCurrentStep(item.step as 1 | 2 | 3)} className={`rounded-xl border px-3 py-3 text-left transition ${currentStep === item.step ? "border-[#B55E37] bg-[#F4E9E1]" : currentStep > item.step ? "border-[#DCCFC4] bg-white" : "border-[#E9E1DA] bg-white/60"}`}>
                  <span className={`text-[10px] font-semibold ${currentStep === item.step ? "text-[#9B512F]" : "text-[#8A817A]"}`}>STEP 0{item.step}</span>
                  <span className="mt-1 block text-xs font-semibold text-[#342820]">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="overflow-hidden rounded-[26px] border border-[#E6DFD7] bg-white">
            <div className="grid lg:grid-cols-12">
              <div className="p-6 sm:p-9 lg:col-span-7 lg:p-11">
                {currentStep === 1 ? (
                  <div>
                <div className="mb-7 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4E9E1] text-[#A65A35]">
                      <House className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold">1. Select appliances</h3>
                      <p className="mt-1 text-xs text-[#7A726C]">Enter the number you use and mark what needs backup.</p>
                    </div>
                  </div>
                  <button type="button" onClick={clearAll} className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#9B512F] hover:text-[#71371F]">
                    <RotateCcw className="h-3.5 w-3.5" /> Clear all
                  </button>
                </div>

                <div className="mb-3 hidden grid-cols-[minmax(0,1fr)_70px_76px_82px] gap-2 px-1 text-[10px] font-semibold uppercase tracking-wide text-[#8A817A] sm:grid">
                  <span>Appliance</span><span>Qty</span><span>Watts</span><span>Backup</span>
                </div>
                <div className="space-y-2">
                  {appliances.map((item) => (
                    <div key={item.id} className="grid grid-cols-[minmax(0,1fr)_64px_70px] items-center gap-2 border-b border-[#EEE8E2] py-3 last:border-0 sm:grid-cols-[minmax(0,1fr)_70px_76px_82px]">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#28201B]">{item.name}</p>
                        <p className="mt-1 text-[10px] text-[#8A817A]">Select quantity to include</p>
                      </div>
                      <label className="text-[9px] text-[#766C64] sm:text-[10px]">
                        <span className="sm:hidden">Qty</span>
                        <input aria-label={item.name + " quantity"} type="number" min="0" max="30" value={item.quantity} onChange={(event) => updateAppliance(item.id, "quantity", Number(event.target.value))} className="mt-1 h-10 w-full rounded-lg border border-[#E5DDD5] px-2 text-sm text-[#211914] outline-none focus:border-[#C86D44]" />
                      </label>
                      <label className="text-[9px] text-[#766C64] sm:text-[10px]">
                        <span className="sm:hidden">Watts</span>
                        <input aria-label={item.name + " wattage"} type="number" min="0" max="20000" value={item.watts} onChange={(event) => updateAppliance(item.id, "watts", Number(event.target.value))} className="mt-1 h-10 w-full rounded-lg border border-[#E5DDD5] px-2 text-sm text-[#211914] outline-none focus:border-[#C86D44]" />
                      </label>
                      <label className="col-span-3 flex items-center gap-2 text-[11px] text-[#766C64] sm:col-span-1 sm:justify-center">
                        <input type="checkbox" checked={item.backup} disabled={item.quantity === 0} onChange={(event) => toggleBackup(item.id, event.target.checked)} className="h-4 w-4 accent-[#B55E37] disabled:opacity-40" />
                        <span className="sm:hidden">Include in backup load</span>
                        <span className="hidden sm:inline">Backup</span>
                      </label>
                    </div>
                  ))}
                </div>

                <form onSubmit={addCustomAppliance} className="mt-6 rounded-2xl border border-dashed border-[#DCCFC4] bg-[#FCFAF8] p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#342820]">
                    <Plus className="h-4 w-4 text-[#A65A35]" /> Add other appliance
                  </div>
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_110px_auto]">
                    <label className="text-[10px] text-[#766C64]">Appliance name
                      <input value={customName} onChange={(event) => setCustomName(event.target.value)} placeholder="e.g. Blender" className={inputClass} maxLength={50} />
                    </label>
                    <label className="text-[10px] text-[#766C64]">Rated watts
                      <input value={customWatts} onChange={(event) => setCustomWatts(event.target.value)} type="number" min="1" max="20000" className={inputClass} />
                    </label>
                    <button type="submit" disabled={!customName.trim() || Number(customWatts) <= 0} className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#B55E37] px-4 text-xs font-semibold text-white transition hover:bg-[#9E4F2C] disabled:cursor-not-allowed disabled:opacity-40">
                      <Plus className="h-4 w-4" /> Add
                    </button>
                  </div>
                </form>
                  </div>
                ) : null}

                {currentStep === 2 ? (
                  <div>
                <div className="mt-8 border-t border-[#EEE8E2] pt-7">
                  <h3 className="mb-5 text-xl font-semibold">2. Power requirements</h3>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-xs font-semibold text-[#514943]">Backup hours
                      <select value={backupHours} onChange={(event) => { const nextHours = Number(event.target.value); setBackupHours(nextHours); setAppliances((current) => current.map((item) => ({ ...item, backupHours: Math.min(item.backupHours, nextHours) }))); }} className={inputClass}>
                        {[2, 4, 6, 8, 10, 12, 16, 20, 24].map((hours) => <option key={hours} value={hours}>{hours} hours</option>)}
                      </select>
                    </label>
                    <label className="text-xs font-semibold text-[#514943]">Peak sunlight hours per day
                      <input type="number" min="2" max="8" step="0.1" value={sunHours} onChange={(event) => setSunHours(Math.max(2, Math.min(8, Number(event.target.value) || 2)))} className={inputClass} />
                      <span className="mt-1 block text-[10px] font-normal text-[#8A817A]">Planning assumption: 4.5 hours for an initial Lagos estimate. Adjust for your location and site data.</span>
                    </label>
                  </div>

                  <div className="mt-5 rounded-2xl bg-[#F8F5F1] p-4">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input type="checkbox" checked={allContinuously} onChange={(event) => setAllContinuously(event.target.checked)} className="mt-0.5 h-4 w-4 accent-[#B55E37]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#342820]">All selected appliances continuously</span>
                        <span className="mt-1 block text-[11px] leading-relaxed text-[#81766E]">Count every selected appliance as running for 24 hours when estimating normal daily energy use.</span>
                      </span>
                    </label>
                  </div>

                  {!allContinuously && selected.length > 0 ? (
                    <div className="mt-5">
                      <p className="mb-3 text-xs font-semibold text-[#514943]">Normal daily usage (hours per day)</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {selected.map((item) => (
                          <label key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-[#EEE8E2] px-3 py-2.5 text-xs text-[#514943]">
                            <span className="min-w-0 truncate">{item.name}</span>
                            <span className="flex shrink-0 items-center gap-2">
                              <input aria-label={item.name + " normal daily usage hours"} type="number" min="0" max="24" step="0.5" value={item.hours} onChange={(event) => updateAppliance(item.id, "hours", Number(event.target.value))} className="h-9 w-16 rounded-lg border border-[#E5DDD5] px-2 text-sm text-[#211914]" />
                              <span className="text-[10px] text-[#8A817A]">hrs</span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {selected.some((item) => item.backup) ? (
                    <div className="mt-5">
                      <p className="mb-3 text-xs font-semibold text-[#514943]">Backup runtime per appliance (hours during an outage)</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {selected.filter((item) => item.backup).map((item) => (
                          <label key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-[#EEE8E2] px-3 py-2.5 text-xs text-[#514943]">
                            <span className="min-w-0 truncate">{item.name}</span>
                            <span className="flex shrink-0 items-center gap-2">
                              <input aria-label={item.name + " backup runtime hours"} type="number" min="0" max={backupHours} step="0.5" value={item.backupHours} onChange={(event) => setAppliances((current) => current.map((appliance) => appliance.id === item.id ? { ...appliance, backupHours: Math.max(0, Math.min(backupHours, Number(event.target.value) || 0)) } : appliance))} className="h-9 w-16 rounded-lg border border-[#E5DDD5] px-2 text-sm text-[#211914]" />
                              <span className="text-[10px] text-[#8A817A]">hrs</span>
                            </span>
                          </label>
                        ))}
                      </div>
                      <p className="mt-2 text-[10px] leading-relaxed text-[#8A817A]">Set the expected daily running time for each backed-up appliance. These runtimes determine the estimated battery energy; the backup window above caps each entry.</p>
                    </div>
                  ) : null}

                  <div className="mt-6">
                    <label className="text-xs font-semibold text-[#514943]">Monthly generator/grid spending (optional)
                      <div className="relative mt-2">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#766C64]">₦</span>
                        <input type="number" min="0" max="100000000" value={monthlySpend} onChange={(event) => setMonthlySpend(event.target.value)} placeholder="e.g. 85000" className={inputClass + " pl-8"} />
                      </div>
                    </label>
                    {spend > 0 ? (
                      <div className="mt-5 rounded-2xl border border-[#EEE8E2] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <label htmlFor="offset-share" className="text-xs font-semibold text-[#514943]">Estimated share of spending avoided</label>
                          <strong className="text-sm text-[#9B512F]">{offsetShare}%</strong>
                        </div>
                        <input id="offset-share" type="range" min="0" max="100" step="5" value={offsetShare} onChange={(event) => setOffsetShare(Number(event.target.value))} className="mt-3 w-full accent-[#B55E37]" />
                        <p className="mt-2 text-[10px] leading-relaxed text-[#8A817A]">This is your scenario assumption, not a guaranteed saving or a tariff forecast.</p>
                      </div>
                    ) : null}
                  </div>
                </div>
                  </div>
                ) : null}

                {currentStep === 3 ? (
                  <div className="rounded-2xl border border-[#E8DED5] bg-[#FCFAF8] p-6 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B512F]">YOUR CONFIGURATION</p>
                    <h3 className="mt-3 text-2xl font-semibold text-[#211914]">Your energy profile is ready.</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#746A62]">Review the live system estimate, then explore the itel Energy catalogue and send your requirements to POA for technical verification.</p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl bg-white p-4"><p className="text-[10px] text-[#857970]">Appliance types selected</p><p className="mt-1 text-2xl font-semibold text-[#342820]">{totals.activeCount}</p></div>
                      <div className="rounded-xl bg-white p-4"><p className="text-[10px] text-[#857970]">Appliances on backup</p><p className="mt-1 text-2xl font-semibold text-[#342820]">{selected.filter((item) => item.backup).length}</p></div>
                    </div>
                    <p className="mt-5 text-xs leading-relaxed text-[#81766E]">Your estimate is indicative. POA will verify appliance starting currents, inverter and battery limits, panel configuration and site conditions before recommending a final system.</p>
                  </div>
                ) : null}

                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#EEE8E2] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button type="button" onClick={() => setCurrentStep((step) => Math.max(1, step - 1) as 1 | 2 | 3)} disabled={currentStep === 1} className="rounded-full border border-[#DCCFC4] px-5 py-3 text-xs font-semibold text-[#744126] transition hover:bg-[#FCFAF8] disabled:invisible">Back</button>
                  {currentStep < 3 ? (
                    <button type="button" onClick={() => setCurrentStep((step) => Math.min(3, step + 1) as 1 | 2 | 3)} disabled={currentStep === 1 && selected.length === 0} className="rounded-full bg-[#B55E37] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#9E4F2C] disabled:cursor-not-allowed disabled:opacity-40">{currentStep === 1 ? "Continue to backup requirements" : "View my system recommendation"} <ArrowUpRight className="ml-2 inline h-4 w-4" /></button>
                  ) : (
                    <button type="button" onClick={() => setCurrentStep(1)} className="rounded-full bg-[#B55E37] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#9E4F2C]">Edit appliance selection</button>
                  )}
                </div>
              </div>

              <aside className="bg-[#744126] p-6 text-[#F7F3EE] sm:p-9 lg:col-span-5 lg:p-11">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C9B8]/75">YOUR INITIAL SYSTEM ESTIMATE</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">A starting point for your solar plan.</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#E5C9B8]/75">Based on {totals.activeCount} selected appliance types, individual backup runtimes and stated design assumptions.</p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#5E321F]/55 p-4">
                    <Zap className="mb-3 h-4 w-4 text-[#E8B18E]" />
                    <p className="text-2xl font-semibold text-white">{number(totals.peakLoad / 1000, 2)} kW</p>
                    <p className="mt-1 text-[10px] text-[#E5C9B8]/75">Total selected load</p>
                  </div>
                  <div className="rounded-2xl bg-[#5E321F]/55 p-4">
                    <BatteryCharging className="mb-3 h-4 w-4 text-[#E8B18E]" />
                    <p className="text-2xl font-semibold text-white">{number(totals.dailyEnergy, 1)} kWh</p>
                    <p className="mt-1 text-[10px] text-[#E5C9B8]/75">Normal daily energy</p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 rounded-2xl border border-white/15 bg-white/5 p-5">
                  <div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Backup peak load</span><strong className="text-lg text-white">{number(totals.backupLoad / 1000, 2)} kW</strong></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Backup energy required</span><strong className="text-lg text-white">{number(totals.backupEnergy, 2)} kWh</strong></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Indicative inverter</span><strong className="text-lg text-white">{number(totals.inverterKva, 1)} kVA</strong></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Battery storage (nominal)</span><strong className="text-lg text-white">{number(totals.batteryKwh, 1)} kWh</strong></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Solar array</span><strong className="text-lg text-white">{number(totals.panelKw, 2)} kWp</strong></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">550W panel guide</span><strong className="text-lg text-white">{totals.panelCount} panels</strong></div>
                </div>

                {spend > 0 ? (
                  <div className="mt-5 rounded-2xl border border-[#D98963]/40 bg-[#8B5031]/55 p-4">
                    <p className="text-[10px] text-[#E5C9B8]/75">Illustrative monthly spend avoided</p>
                    <p className="mt-1 text-2xl font-semibold text-white">₦{Math.round(estimatedSavings).toLocaleString("en-NG")}</p>
                    <p className="mt-1 text-[10px] text-[#E5C9B8]/70">{offsetShare}% of your entered monthly spend</p>
                  </div>
                ) : null}

                <a href={`https://wa.me/2348029579538?text=${encodeURIComponent(quoteText)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C86D44] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#AD5935]">
                  Discuss this estimate <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-[#E5C9B8]/65">
                  <CircleHelp className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Indicative planning only, not a final engineering design. Battery sizing uses the entered backup runtimes, 80% depth of discharge and 90% inverter efficiency. Inverter sizing assumes 0.8 power factor and 25% headroom; motor starting/surge currents may require a larger unit. Confirm appliance nameplates, battery chemistry, roof conditions, solar resource and site requirements with POA. Cost offsets are illustrative, not guaranteed savings.
                </p>
              </aside>
            </div>
            {currentStep === 3 ? (
              <SolarSystemRecommendation
                inverterKva={totals.inverterKva}
                batteryKwh={totals.batteryKwh}
                panelKw={totals.panelKw}
                panelCount={totals.panelCount}
                dailyEnergy={totals.dailyEnergy}
                backupEnergy={totals.backupEnergy}
              />
            ) : null}
          </div>
          </div>
        ) : <WeatherForecastPanel />}

        <div className="mt-5 flex flex-col gap-3 border-t border-[#E6DFD7] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-[#81766E]">Need help choosing the right setup? POA can review your requirements and prepare a tailored recommendation.</p>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#9B512F] hover:text-[#71371F]">Request a detailed quote <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
