export type Holding = {
  id: string;
  user_id: string;
  stock_code: string;
  company_name: string | null;
  sector: string | null;
  category: string | null;
  lot: number;
  average_price: number;
  current_price: number;
  dividend_per_share: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type HoldingInput = Omit<Holding, 'id' | 'user_id' | 'created_at' | 'updated_at'>;

export type AppSettings = {
  user_id: string;
  monthly_dividend_target: number;
  target_age: number;
  current_age: number;
  monthly_investment: number;
  assumed_dividend_yield: number;
  currency: string;
};

export type AppSettingsInput = Omit<AppSettings, 'user_id' | 'currency'>;

export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  created_at: string;
  updated_at: string;
};
