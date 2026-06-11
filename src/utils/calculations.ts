import type { AppSettings, Holding } from '../types/database';

export type HoldingMetrics = Holding & {
  shares: number;
  invested_value: number;
  market_value: number;
  unrealized_gain_loss: number;
  annual_dividend: number;
  monthly_dividend: number;
  dividend_yield_on_cost: number;
  dividend_yield_on_market: number;
  portfolio_weight: number;
  dividend_contribution: number;
};

export type PortfolioTotals = {
  totalInvestedCapital: number;
  totalMarketValue: number;
  totalUnrealizedGainLoss: number;
  estimatedMonthlyDividend: number;
  estimatedAnnualDividend: number;
  progressToMonthlyTarget: number;
  gapToMonthlyTarget: number;
  requiredAdditionalCapital: number;
  remainingMonthsToTargetAge: number;
  estimatedMonthlyInvestmentNeeded: number;
};

export const defaultSettings: AppSettings = {
  user_id: '',
  monthly_dividend_target: 4_000_000,
  target_age: 45,
  current_age: 31,
  monthly_investment: 5_000_000,
  assumed_dividend_yield: 6,
  currency: 'IDR',
};

export const calculatePortfolio = (holdings: Holding[], settings: AppSettings) => {
  const baseMetrics = holdings.map((holding) => {
    const shares = Number(holding.lot || 0) * 100;
    const invested_value = shares * Number(holding.average_price || 0);
    const market_value = shares * Number(holding.current_price || 0);
    const annual_dividend = shares * Number(holding.dividend_per_share || 0);
    const monthly_dividend = annual_dividend / 12;

    return {
      ...holding,
      shares,
      invested_value,
      market_value,
      unrealized_gain_loss: market_value - invested_value,
      annual_dividend,
      monthly_dividend,
      dividend_yield_on_cost: invested_value > 0 ? annual_dividend / invested_value : 0,
      dividend_yield_on_market: market_value > 0 ? annual_dividend / market_value : 0,
      portfolio_weight: 0,
      dividend_contribution: 0,
    } satisfies HoldingMetrics;
  });

  const totalInvestedCapital = baseMetrics.reduce((sum, item) => sum + item.invested_value, 0);
  const totalMarketValue = baseMetrics.reduce((sum, item) => sum + item.market_value, 0);
  const estimatedAnnualDividend = baseMetrics.reduce((sum, item) => sum + item.annual_dividend, 0);
  const estimatedMonthlyDividend = estimatedAnnualDividend / 12;
  const totalUnrealizedGainLoss = totalMarketValue - totalInvestedCapital;
  const target = Number(settings.monthly_dividend_target || 0);
  const progressToMonthlyTarget = target > 0 ? estimatedMonthlyDividend / target : 0;
  const gapToMonthlyTarget = Math.max(target - estimatedMonthlyDividend, 0);
  const assumedYield = Number(settings.assumed_dividend_yield || 0) / 100;
  const requiredAdditionalCapital = assumedYield > 0 ? (gapToMonthlyTarget * 12) / assumedYield : 0;
  const remainingYears = Math.max(Number(settings.target_age || 0) - Number(settings.current_age || 0), 0);
  const remainingMonthsToTargetAge = remainingYears * 12;
  const estimatedMonthlyInvestmentNeeded =
    remainingMonthsToTargetAge > 0 ? requiredAdditionalCapital / remainingMonthsToTargetAge : requiredAdditionalCapital;

  const metrics = baseMetrics.map((holding) => ({
    ...holding,
    portfolio_weight: totalMarketValue > 0 ? holding.market_value / totalMarketValue : 0,
    dividend_contribution: estimatedMonthlyDividend > 0 ? holding.monthly_dividend / estimatedMonthlyDividend : 0,
  }));

  const totals: PortfolioTotals = {
    totalInvestedCapital,
    totalMarketValue,
    totalUnrealizedGainLoss,
    estimatedMonthlyDividend,
    estimatedAnnualDividend,
    progressToMonthlyTarget,
    gapToMonthlyTarget,
    requiredAdditionalCapital,
    remainingMonthsToTargetAge,
    estimatedMonthlyInvestmentNeeded,
  };

  return { metrics, totals };
};
