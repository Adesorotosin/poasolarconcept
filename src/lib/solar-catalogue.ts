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
 * Add verified POA-supplied products here.
 * Do not publish a product until its model, electrical specifications,
 * image/URL (where available), and current selling price are confirmed.
 */
export const solarProductCatalogue: SolarProduct[] = [];
