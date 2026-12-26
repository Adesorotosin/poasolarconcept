export type SolarProductCategory = "inverter" | "battery" | "panel" | "accessory";

export type SolarProduct = {
  id: string;
  category: SolarProductCategory;
  brand: string;
  model: string;
  imageUrl?: string;
  productUrl?: string;
  priceNgn?: number;
  specifications: {
    inverterKva?: number;
    batteryKwh?: number;
    batteryVoltage?: number;
    panelWatts?: number;
    nominalVoltage?: number;
    maxPvInputKw?: number;
  };
};

/**
 * Selected itel Energy models referenced from publicly accessible product listings.
 * These are catalogue references only, not confirmation of POA stock, supplier
 * relationship, current selling prices, or warranty terms. Keep POA prices empty
 * until POA confirms its own current prices and availability.
 *
 * Electrical compatibility and final quantities must be checked against the
 * exact supplied model/revision datasheets by POA's technical team.
 */
export const solarProductCatalogue: SolarProduct[] = [
  {
    id: "itel-ipv-3k24upro",
    category: "inverter",
    brand: "itel Energy",
    model: "IPV-3K24UPRO · 3kW / 24V Hybrid Inverter",
    imageUrl: "https://i0.wp.com/itelsolar.ng/wp-content/uploads/2026/12/itel-3kW-Hybrid-Solar-Inverter-%E2%80%93-24V-Pure-Sine-Wave-Powers-ACs-TVs-Fridge-1.jpg",
    productUrl: "https://itelsolar.ng/product/itel-3kw-24v-hybrid-solar-inverter-pro-ip54-4500w-mppt-pv-input-ipv-3k24upro/",
    specifications: {
      inverterKva: 3,
      nominalVoltage: 24,
      batteryVoltage: 24,
      maxPvInputKw: 4.5,
    },
  },
  {
    id: "itel-ipw-25100",
    category: "battery",
    brand: "itel Energy",
    model: "IPW-25100 · 2.56kWh / 25.6V LiFePO₄ Battery",
    imageUrl: "https://i0.wp.com/itelsolar.ng/wp-content/uploads/2026/12/itel-2.56kWh-Lithium-Battery-Wall-Mounted-Backup-for-Homes-Shops-25.6V-LiFePO4-2-1.jpg",
    productUrl: "https://itelsolar.ng/product/itel-2-56kwh-25-6v-100ah-lithium-solar-battery-24v-6000-cycles-ipw-25100/",
    specifications: {
      batteryKwh: 2.56,
      batteryVoltage: 24,
      nominalVoltage: 25.6,
    },
  },
  {
    id: "itel-ipl-51100a",
    category: "battery",
    brand: "itel Energy",
    model: "IPL-51100A · 5.12kWh / 51.2V LiFePO₄ Battery",
    imageUrl: "https://i0.wp.com/itelsolar.ng/wp-content/uploads/2026/12/itel-5.12kWh-Lithium-Battery-%E2%80%93-Long-Backup-for-Homes-Clinics-Offices-48V-LiFePO4-2.jpg",
    productUrl: "https://itelsolar.ng/product/itel-5-12kwh-48v-100ah-lithium-solar-battery-51-2v-6000-cycles-ipl-51100a/",
    specifications: {
      batteryKwh: 5.12,
      batteryVoltage: 48,
      nominalVoltage: 51.2,
    },
  },
  {
    id: "itel-ipl-51200h",
    category: "battery",
    brand: "itel Energy",
    model: "IPL-51200H · 10.24kWh / 51.2V LiFePO₄ Battery",
    imageUrl: "https://mtdhekhbapszijzbebfi.supabase.co/storage/v1/object/public/updated%20products/c.jpeg",
    productUrl: "https://itelsolar.ng/product/itel-10-24kwh-48v-200ah-lithium-solar-battery-51-2v-6000-cycles-ipl-51200h/",
    specifications: {
      batteryKwh: 10.24,
      batteryVoltage: 48,
      nominalVoltage: 51.2,
    },
  },
  {
    id: "itel-isp-430w-t18d",
    category: "panel",
    brand: "itel Energy",
    model: "ISP-430W-T18D · 430W Solar Panel",
    imageUrl: "https://lumitechperu.com/api/scrooge/file/FL-3D8233DA?v=-1",
    productUrl: "https://itelsolar.ng/product/itel-430w-high-efficiency-solar-panel-22-02-module-efficiency-isp-430w-t18d/",
    specifications: {
      panelWatts: 430,
    },
  },
  {
    id: "itel-isp-620w",
    category: "panel",
    brand: "itel Energy",
    model: "ISP-620W · 620W N-Type Bifacial Solar Panel",
    imageUrl: "https://lumitechperu.com/api/scrooge/file/FL-3D8233DA?v=-1",
    productUrl: "https://itelsolar.ng/product/itel-620w-solar-panel-n-type-mono-cells-bifacial/",
    specifications: {
      panelWatts: 620,
    },
  },
];
