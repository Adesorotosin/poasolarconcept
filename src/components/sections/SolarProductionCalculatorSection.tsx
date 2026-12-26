"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, BatteryCharging, Calculator, House, Sun, Zap } from "lucide-react";
import Link from "next/link";
import WeatherForecastPanel from "./WeatherForecastPanel";

type Appliance = { id: string; name: string; watts: number; quantity: number; hours: number };
const defaults: Appliance[] = [
  { id: "lights", name: "LED lights", watts: 10, quantity: 8, hours: 6 },
  { id: "fans", name: "Ceiling fans", watts: 75, quantity: 3, hours: 8 },
  { id: "tv", name: "Television", watts: 100, quantity: 1, hours: 5 },
  { id: "fridge", name: "Refrigerator", watts: 180, quantity: 1, hours: 10 },
  { id: "laptop", name: "Laptop", watts: 65, quantity: 2, hours: 5 },
  { id: "router", name: "Wi-Fi router", watts: 15, quantity: 1, hours: 12 },
  { id: "ac", name: "Air conditioner", watts: 1200, quantity: 0, hours: 6 },
  { id: "pump", name: "Water pump", watts: 750, quantity: 0, hours: 1 },
  { id: "freezer", name: "Deep freezer", watts: 250, quantity: 0, hours: 8 },
  { id: "other", name: "Other appliances", watts: 200, quantity: 0, hours: 2 },
];
const inputClass = "mt-2 h-11 w-full rounded-xl border border-[#E5DDD5] bg-white px-3 text-sm text-[#211914] outline-none focus:border-[#C86D44] focus:ring-2 focus:ring-[#C86D44]/15";

export default function SolarProductionCalculatorSection() {
  const [tab, setTab] = useState<"calculator" | "weather">("calculator");
  const [appliances, setAppliances] = useState(defaults);
  const [backupHours, setBackupHours] = useState(8);
  const totals = useMemo(() => {
    const active = appliances.filter((item) => item.quantity > 0);
    const peakLoad = active.reduce((sum, item) => sum + item.watts * item.quantity, 0);
    const dailyEnergy = active.reduce((sum, item) => sum + item.watts * item.quantity * item.hours, 0) / 1000;
    const inverter = Math.max(1, Math.ceil((peakLoad * 1.25) / 1000));
    const battery = Math.max(1, (dailyEnergy * (backupHours / 24)) / 0.8);
    const panelKw = dailyEnergy / (4.5 * 0.8);
    const panelCount = Math.max(1, Math.ceil((panelKw * 1000) / 550));
    return { peakLoad, dailyEnergy, inverter, battery, panelKw, panelCount, activeCount: active.length };
  }, [appliances, backupHours]);
  function update(id: string, key: "quantity" | "hours", value: number) {
    setAppliances((current) => current.map((item) => item.id === id ? { ...item, [key]: Math.max(0, Math.min(key === "quantity" ? 30 : 24, value)) } : item));
  }
  const quoteText = [
    "Hello POA Solar Concept, please help me review this solar system estimate.", "",
    ...appliances.filter((item) => item.quantity > 0).map((item) => `${item.name}: ${item.quantity} × ${item.watts}W, ${item.hours} hours/day`), "",
    `Peak load: ${(totals.peakLoad / 1000).toFixed(2)} kW`,
    `Daily energy: ${totals.dailyEnergy.toFixed(2)} kWh`,
    `Backup target: ${backupHours} hours`,
    `Indicative inverter: ${totals.inverter} kVA`,
    `Indicative battery: ${totals.battery.toFixed(1)} kWh`,
    `Indicative solar array: ${totals.panelKw.toFixed(2)} kWp (${totals.panelCount} × 550W panels)`, "",
    "Please confirm the appropriate system design and provide a quotation."
  ].join("\n");

  return (
    <section id="calculator" className="bg-[#F7F3EE] py-20 text-[#14110F] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-[#C86D44] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A4E32]">PLAN YOUR POWER</p>
          <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[3.35rem]">A clearer picture of your solar needs.</h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#6B625B] sm:text-base">Estimate the system your appliances may need, or check the solar conditions around your installation location.</p>
        </div>
        <div className="mb-6 flex rounded-full border border-[#E3DAD0] bg-white p-1.5 sm:inline-flex">
          <button type="button" onClick={() => setTab("calculator")} aria-pressed={tab === "calculator"} className={`flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition sm:flex-none sm:px-7 sm:text-sm ${tab === "calculator" ? "bg-[#B55E37] text-white" : "text-[#6B625B] hover:text-[#9E5634]"}`}><Calculator className="h-4 w-4" /> Solar calculator</button>
          <button type="button" onClick={() => setTab("weather")} aria-pressed={tab === "weather"} className={`flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition sm:flex-none sm:px-7 sm:text-sm ${tab === "weather" ? "bg-[#B55E37] text-white" : "text-[#6B625B] hover:text-[#9E5634]"}`}><Sun className="h-4 w-4" /> Weather forecast</button>
        </div>
        {tab === "calculator" ? (
          <div className="overflow-hidden rounded-[26px] border border-[#E6DFD7] bg-white">
            <div className="grid lg:grid-cols-12">
              <div className="p-6 sm:p-9 lg:col-span-7 lg:p-11">
                <div className="mb-7 flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4E9E1] text-[#A65A35]"><House className="h-5 w-5" /></span><div><h3 className="text-xl font-semibold">What do you need to power?</h3><p className="mt-1 text-xs text-[#7A726C]">Choose appliances and adjust quantity and daily use.</p></div></div>
                <div className="space-y-3">
                  {appliances.map((item) => <div key={item.id} className="grid grid-cols-[minmax(0,1fr)_74px_74px] items-center gap-3 border-b border-[#EEE8E2] pb-3 last:border-0"><div className="min-w-0"><p className="truncate text-sm font-medium text-[#28201B]">{item.name}</p><p className="mt-1 text-[11px] text-[#8A817A]">{item.watts}W each</p></div><label className="text-[10px] text-[#766C64]">Quantity<input aria-label={item.name + " quantity"} type="number" min="0" max="30" value={item.quantity} onChange={(event) => update(item.id, "quantity", Number(event.target.value))} className="mt-1 h-10 w-full rounded-lg border border-[#E5DDD5] px-2 text-sm text-[#211914] outline-none focus:border-[#C86D44]" /></label><label className="text-[10px] text-[#766C64]">Hours/day<input aria-label={item.name + " hours per day"} type="number" min="0" max="24" value={item.hours} onChange={(event) => update(item.id, "hours", Number(event.target.value))} className="mt-1 h-10 w-full rounded-lg border border-[#E5DDD5] px-2 text-sm text-[#211914] outline-none focus:border-[#C86D44]" /></label></div>)}
                </div>
                <div className="mt-7 max-w-xs"><label htmlFor="backup-hours" className="text-xs font-semibold text-[#514943]">How many hours of backup do you need?</label><select id="backup-hours" value={backupHours} onChange={(event) => setBackupHours(Number(event.target.value))} className={inputClass}><option value={4}>4 hours</option><option value={6}>6 hours</option><option value={8}>8 hours</option><option value={12}>12 hours</option><option value={24}>24 hours</option></select></div>
              </div>
              <aside className="bg-[#744126] p-6 text-[#F7F3EE] sm:p-9 lg:col-span-5 lg:p-11">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C9B8]/75">YOUR INITIAL SYSTEM ESTIMATE</p><h3 className="mt-3 text-2xl font-semibold text-white">A starting point for your solar plan.</h3><p className="mt-2 text-xs leading-relaxed text-[#E5C9B8]/75">Based on {totals.activeCount} appliance types, typical wattage assumptions and your backup target.</p>
                <div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#5E321F]/55 p-4"><Zap className="mb-3 h-4 w-4 text-[#E8B18E]" /><p className="text-2xl font-semibold text-white">{(totals.peakLoad / 1000).toFixed(2)} kW</p><p className="mt-1 text-[10px] text-[#E5C9B8]/75">Peak appliance load</p></div><div className="rounded-2xl bg-[#5E321F]/55 p-4"><BatteryCharging className="mb-3 h-4 w-4 text-[#E8B18E]" /><p className="text-2xl font-semibold text-white">{totals.dailyEnergy.toFixed(1)} kWh</p><p className="mt-1 text-[10px] text-[#E5C9B8]/75">Daily energy use</p></div></div>
                <div className="mt-5 space-y-4 rounded-2xl border border-white/15 bg-white/5 p-5"><div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Indicative inverter</span><strong className="text-lg text-white">{totals.inverter} kVA</strong></div><div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Battery storage</span><strong className="text-lg text-white">{totals.battery.toFixed(1)} kWh</strong></div><div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">Solar array</span><strong className="text-lg text-white">{totals.panelKw.toFixed(2)} kWp</strong></div><div className="flex items-center justify-between gap-3"><span className="text-xs text-[#E5C9B8]/80">550W panel guide</span><strong className="text-lg text-white">{totals.panelCount} panels</strong></div></div>
                <a href={`https://wa.me/2348029579538?text=${encodeURIComponent(quoteText)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C86D44] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#AD5935]">Discuss this estimate <ArrowUpRight className="h-4 w-4" /></a>
                <p className="mt-4 text-[10px] leading-relaxed text-[#E5C9B8]/65">Planning estimate only, not an engineering design or final equipment specification. Actual sizing depends on appliance starting currents, usage patterns, battery chemistry, solar conditions and site assessment.</p>
              </aside>
            </div>
          </div>
        ) : <WeatherForecastPanel />}
        <div className="mt-5 flex flex-col gap-3 border-t border-[#E6DFD7] pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-xl text-xs leading-relaxed text-[#81766E]">Need help choosing the right setup? POA can review your requirements and prepare a tailored recommendation.</p><Link href="/contact" className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#9B512F] hover:text-[#71371F]">Request a detailed quote <ArrowUpRight className="h-4 w-4" /></Link></div>
      </div>
    </section>
  );
}
