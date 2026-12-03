import { calculateDeal } from "@/lib/deal/calculate";
import type { FinanceType } from "@/types/vehicle-detail";
import {
  ILLUSTRATION_BASE_DEPOSIT,
  ILLUSTRATION_BASE_TERM,
  ILLUSTRATION_HP_TERM,
  ILLUSTRATION_PCP_MILEAGE,
} from "@/lib/finance/assumptions";

export {
  ILLUSTRATION_BASE_DEPOSIT,
  ILLUSTRATION_BASE_TERM,
  ILLUSTRATION_HP_TERM,
  ILLUSTRATION_PCP_MILEAGE,
};

export function illustrateFinance({
  cashPrice,
  representativeMonthly,
  deposit,
  term,
  financeType,
  negativeEquity = 0,
  apr,
  vehicleYear = 2021,
  vehicleMileage = 0,
}: {
  cashPrice: number;
  representativeMonthly: number;
  deposit: number;
  term: number;
  financeType: FinanceType;
  negativeEquity?: number;
  /** Personalised profile APR only. Omit for the catalogue quote. */
  apr?: number;
  vehicleYear?: number;
  vehicleMileage?: number;
}): {
  monthlyPayment: number;
  totalPayable: number;
  amountFinanced: number;
  deposit: number;
  term: number;
  financeType: FinanceType;
} {
  const safeDeposit = Math.min(Math.max(0, Math.round(deposit)), cashPrice);
  const shortfall = Math.max(0, negativeEquity);
  // 72 and 84 months are HP. Do not invent a PCP quote at those terms.
  const resolvedType: FinanceType =
    financeType === "pcp" && term > ILLUSTRATION_BASE_TERM ? "hp" : financeType;
  const resolvedTerm =
    resolvedType === "pcp" ? Math.min(term, ILLUSTRATION_BASE_TERM) : term;
  const deal = calculateDeal(
    {
      vehiclePrice: cashPrice,
      vehicleYear,
      vehicleMileage,
      representativeMonthly,
      cashDeposit: safeDeposit,
      pxValue: shortfall > 0 ? 0 : undefined,
      pxSettlement: shortfall > 0 ? shortfall : undefined,
      financeType: resolvedType,
      term: resolvedTerm,
      annualMileage:
        resolvedType === "pcp" ? ILLUSTRATION_PCP_MILEAGE : undefined,
      productIds: [],
    },
    apr && apr > 0
      ? {
          apr,
          maximumAdvance: Number.POSITIVE_INFINITY,
          maximumTerm: ILLUSTRATION_HP_TERM,
          productType: resolvedType,
          expiresAt: "",
        }
      : undefined,
  );

  return {
    monthlyPayment: deal.monthlyPayment,
    totalPayable: deal.totalPayable,
    amountFinanced: deal.amountFinanced,
    deposit: deal.cashDeposit,
    term: resolvedTerm,
    financeType: resolvedType,
  };
}

export function getIllustratedMonthly(
  vehicle: { cashPrice: number; monthlyPayment: number },
  deposit: number,
  term: number,
  financeType: FinanceType = "hp",
  apr?: number,
): number {
  return illustrateFinance({
    cashPrice: vehicle.cashPrice,
    representativeMonthly: vehicle.monthlyPayment,
    deposit,
    term,
    financeType,
    apr,
  }).monthlyPayment;
}
