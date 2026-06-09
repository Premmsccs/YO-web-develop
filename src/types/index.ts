export interface ChartConfig {
  type: string;
  title: string;
  xKey: string;
  yKey: string;
}

export interface ExchangeRate {
  currency: string;
  rate: number;
}

export interface ExchangeRates {
  base: string;
  date: string;
  rates: ExchangeRate[];
}

export interface Message {
  id: number;
  role: "user" | "bot" | "typing" | "error" | "rateLimit";
  text: string;
  data?: any[];
  rowCount?: number;
  intent?: string | null;
  chart?: ChartConfig | null;
  rateLimitSec?: number;
  original?: string;
  exchangeRates?: ExchangeRates | null;
}

export interface IconProps {
  size?: number;
  dark?: boolean;
}

export interface ChartProps {
  labels: string[];
  values: number[];
  chartId: string;
  dark: boolean;
}
