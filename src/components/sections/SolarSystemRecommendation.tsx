"use client";

import { useMemo, useState } from "react";
import { Printer, Building2, PackageSearch } from "lucide-react";
import { solarProductCatalogue } from "@/lib/solar-catalogue";

type Props = {
  inverterKva: number;
  batteryKwh: number;
  panelKw: number;
  panelCount: number;
  dailyEnergy: number;
  backupEnergy: number;
};

const buildingTypes = [
  { value: "bungalow", label: "Bungalow" },
  { value: "duplex", label: "Duplex" },
  { value: "storey", label: "Storey building" },
  { value: "commercial", label: "Shop / commercial property" },
  { value: "other", label: "Other building type" },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

export default function SolarSystemRecommendation({
  inverterKva,
  batteryKwh,
  panelKw,
  panelCount,
  dailyEnergy,
  backupEnergy,
}: Props) {
  const [buildingType, setBuildingType] = useState("bungalow");

  const catalogueStatus = useMemo(() => {
    const categories = ["inverter", "battery", "panel"] as const;
    return categories.map((category) => ({
      category,
      count: solarProductCatalogue.filter((product) => product.category === category).length,
    }));
  }, []);

  const hasPricedProducts = solarProductCatalogue.some(
    (product) => typeof product.priceNgn === "number" && product.priceNgn > 0,
  );
  const quoteMessage = [
    "Hello POA Solar Concept, please prepare a verified product-matched quotation for my solar estimate.",
    `Building type: ${buildingTypes.find((item) => item.value === buildingType)?.label ?? buildingType}`,
    `Indicative inverter: ${inverterKva.toFixed(1)} kVA`,
    `Indicative battery: ${batteryKwh.toFixed(1)} kWh`,
    `Indicative solar array: ${panelKw.toFixed(2)} kWp`,
    `Panel guide: ${panelCount} × 550W`,
    `Daily energy: ${dailyEnergy.toFixed(2)} kWh`,
    `Backup energy: ${backupEnergy.toFixed(2)} kWh`,
    "Please verify product compatibility, equipment prices, accessories and installation after reviewing the site requirements.",
  ].join("\n");

  return (
    <section id="system-recommendation" className="border-t border-[#E9E1DA] bg-[#FCFAF8] p-6 sm:p-9 lg:p-11">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B512F]">NEXT: BUILD YOUR SYSTEM</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#211914] sm:text-3xl">Your system recommendation</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#746A62]">
            Explore selected itel Energy inverters, lithium batteries and solar panels. POA availability, final compatibility and selling prices must be confirmed before quotation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#DCCFC4] px-5 py-3 text-xs font-semibold text-[#744126] transition hover:border-[#C86D44] hover:bg-white"
        >
          <Printer className="h-4 w-4" /> Print / save estimate
        </button>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Inverter capacity guide", value: inverterKva > 0 ? `${inverterKva.toLocaleString("en-NG")} kVA` : "Not yet sized" },
          { label: "Battery storage guide", value: batteryKwh > 0 ? `${batteryKwh.toFixed(1)} kWh` : "Not yet sized" },
          { label: "Solar array guide", value: panelKw > 0 ? `${panelKw.toFixed(2)} kWp` : "Not yet sized" },
          { label: "Panel quantity guide", value: panelCount > 0 ? `${panelCount} × 550W` : "Not yet sized" },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-[#E8DED5] bg-white p-4">
            <p className="text-[10px] font-medium text-[#857970]">{item.label}</p>
            <p className="mt-2 text-xl font-semibold text-[#342820]">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)]">
        <div className="rounded-2xl border border-[#E8DED5] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <PackageSearch className="h-5 w-5 text-[#A65A35]" />
            <h4 className="text-base font-semibold text-[#342820]">itel Energy product range</h4>
          </div>
          {solarProductCatalogue.length === 0 ? (
            <div className="mt-5 rounded-xl bg-[#F8F5F1] p-5">
              <p className="text-sm font-semibold text-[#342820]">Product catalogue setup is the next step.</p>
              <p className="mt-2 text-xs leading-relaxed text-[#766C64]">
                No product has been listed or priced yet, so this estimate will not display invented brands, models, images or prices. Once POA’s verified catalogue is added, this area will show capacity matches, recommended quantities, product links and itemised prices.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {catalogueStatus.map((item) => (
                  <span key={item.category} className="rounded-full border border-[#E5DAD0] px-3 py-1.5 text-[10px] font-medium capitalize text-[#766C64]">
                    {item.category}: {item.count} listed
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {solarProductCatalogue.map((product) => (
                <article key={product.id} className="flex gap-4 rounded-xl border border-[#EEE8E2] p-3">
                  {product.imageUrl ? (
                    // Product images are optional until POA supplies verified image URLs.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.imageUrl} alt={product.brand + " " + product.model} className="h-20 w-20 rounded-lg object-cover" />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#F4E9E1] text-[10px] text-[#9B512F]">POA product</div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wide text-[#8A817A]">{product.category}</p>
                    <p className="mt-1 text-sm font-semibold text-[#342820]">{product.brand} {product.model}</p>
                    <p className="mt-1 text-xs text-[#766C64]">
                      {typeof product.priceNgn === "number" && product.priceNgn > 0 ? money(product.priceNgn) : "Price on request"}
                    </p>
                    {product.productUrl ? <a href={product.productUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-semibold text-[#9B512F] underline">Product details</a> : null}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#E8DED5] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#A65A35]" />
            <h4 className="text-base font-semibold text-[#342820]">Installation requirements</h4>
          </div>
          <label className="mt-5 block text-xs font-semibold text-[#514943]">
            Building type
            <select value={buildingType} onChange={(event) => setBuildingType(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-[#E5DDD5] bg-white px-3 text-sm text-[#211914] outline-none focus:border-[#C86D44]">
              {buildingTypes.map((building) => <option key={building.value} value={building.value}>{building.label}</option>)}
            </select>
          </label>
          <div className="mt-5 space-y-3 border-t border-[#EEE8E2] pt-4 text-xs">
            <div className="flex justify-between gap-3"><span className="text-[#81766E]">Normal daily energy</span><strong className="text-[#342820]">{dailyEnergy.toFixed(2)} kWh</strong></div>
            <div className="flex justify-between gap-3"><span className="text-[#81766E]">Backup energy</span><strong className="text-[#342820]">{backupEnergy.toFixed(2)} kWh</strong></div>
            <div className="flex justify-between gap-3"><span className="text-[#81766E]">Installation estimate</span><strong className="text-[#9B512F]">Site quote required</strong></div>
            <div className="flex justify-between gap-3"><span className="text-[#81766E]">Accessories estimate</span><strong className="text-[#9B512F]">Design dependent</strong></div>
          </div>
          <p className="mt-4 rounded-xl bg-[#F8F5F1] p-3 text-[10px] leading-relaxed text-[#81766E]">
            Building type is captured for the quotation request. Installation and accessory costs will only be calculated after POA confirms cable runs, roof structure, mounting, protection devices, earthing, location and site conditions.
          </p>
          <a href={`https://wa.me/2348029579538?text=${encodeURIComponent(quoteMessage)}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#C86D44] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#AD5935]">
            Request verified POA quotation
          </a>
          <div className="mt-5 rounded-xl bg-[#744126] p-4 text-white">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#E5C9B8]">Estimated equipment total</p>
            <p className="mt-2 text-xl font-semibold">{hasPricedProducts ? "Catalogue pricing pending matching" : "Awaiting verified prices"}</p>
            <p className="mt-2 text-[10px] leading-relaxed text-[#E5C9B8]/75">A total will appear when POA confirms compatible products, quantities and current selling prices. No placeholder prices are used.</p>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[10px] leading-relaxed text-[#8A817A]">
        Preliminary planning estimate only. Final product compatibility, inverter surge capacity, battery/BMS limits, PV string voltage and current, protection devices, cable sizing and installation costs must be verified by POA’s technical team before purchase or installation.
      </p>
    </section>
  );
}
