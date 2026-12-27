function readNumber(name: string, value: string | undefined): number {
  const parsed = Number(value);
  if (!value || !Number.isFinite(parsed)) {
    throw new Error(`Missing or invalid environment variable: ${name}`);
  }
  return parsed;
}

export const EXCHANGE_RATE_THB_TO_LKR = readNumber(
  "NEXT_PUBLIC_EXCHANGE_RATE_THB_TO_LKR",
  process.env.NEXT_PUBLIC_EXCHANGE_RATE_THB_TO_LKR,
);
export const CARGO_RATE_PER_KG_LKR = readNumber(
  "NEXT_PUBLIC_CARGO_RATE_PER_KG_LKR",
  process.env.NEXT_PUBLIC_CARGO_RATE_PER_KG_LKR,
);
export const MIN_COMMISSION_LKR = readNumber(
  "NEXT_PUBLIC_MIN_COMMISSION_LKR",
  process.env.NEXT_PUBLIC_MIN_COMMISSION_LKR,
);
export const COMMISSION_PERCENTAGE = readNumber(
  "NEXT_PUBLIC_COMMISSION_PERCENTAGE",
  process.env.NEXT_PUBLIC_COMMISSION_PERCENTAGE,
);
export const LOCAL_COURIER_FEE_LKR = readNumber(
  "NEXT_PUBLIC_LOCAL_COURIER_FEE_LKR",
  process.env.NEXT_PUBLIC_LOCAL_COURIER_FEE_LKR,
);
export const LOCAL_COURIER_OVERWEIGHT_RATE_LKR_PER_KG = readNumber(
  "NEXT_PUBLIC_LOCAL_COURIER_OVERWEIGHT_RATE_LKR_PER_KG",
  process.env.NEXT_PUBLIC_LOCAL_COURIER_OVERWEIGHT_RATE_LKR_PER_KG,
);
export const GOOGLE_FORM_URL = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL ?? "";

export function calculateLocalCourierFee(weightGrams: number): number {
  if (weightGrams <= 1000) return LOCAL_COURIER_FEE_LKR;

  const extraStartedKilograms = Math.ceil((weightGrams - 1000) / 1000);
  return LOCAL_COURIER_FEE_LKR + extraStartedKilograms * LOCAL_COURIER_OVERWEIGHT_RATE_LKR_PER_KG;
}

export type EstimateItem = {
  id: string;
  name: string;
  priceThb: number;
  weightGrams: number;
  quantity: number;
};

export type ItemBreakdown = {
  itemCostLkr: number;
  cargoCostLkr: number;
  commissionLkr: number;
  subtotalLkr: number;
  finalUnitPriceLkr: number;
  lineTotalLkr: number;
};

export function calculateItem(priceThb: number, weightGrams: number, quantity: number): ItemBreakdown {
  const itemCostLkr = priceThb * EXCHANGE_RATE_THB_TO_LKR;
  const cargoCostLkr = (weightGrams / 1000) * CARGO_RATE_PER_KG_LKR;
  const commissionLkr = Math.max(
    MIN_COMMISSION_LKR,
    Math.round((itemCostLkr * COMMISSION_PERCENTAGE) / 100) * 100,
  );
  const subtotalLkr = itemCostLkr + cargoCostLkr + commissionLkr;
  const finalUnitPriceLkr = Math.ceil(subtotalLkr / 50) * 50;

  return {
    itemCostLkr,
    cargoCostLkr,
    commissionLkr,
    subtotalLkr,
    finalUnitPriceLkr,
    lineTotalLkr: finalUnitPriceLkr * quantity,
  };
}

export function formatLkr(amount: number): string {
  return `LKR ${Math.round(amount).toLocaleString("en-LK")}`;
}