import { type FC } from "react";
import { type ExchangeRates } from "../types";

// Currency flag emojis (ISO 4217 → flag)
const FLAG: Record<string, string> = {
  USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", INR: "🇮🇳", JPY: "🇯🇵",
  CNY: "🇨🇳", AUD: "🇦🇺", CAD: "🇨🇦", SGD: "🇸🇬", AED: "🇦🇪",
  MYR: "🇲🇾", HKD: "🇭🇰", CHF: "🇨🇭", KRW: "🇰🇷", BRL: "🇧🇷",
  MXN: "🇲🇽", NOK: "🇳🇴", SEK: "🇸🇪", THB: "🇹🇭", IDR: "🇮🇩",
  NZD: "🇳🇿", ZAR: "🇿🇦", TRY: "🇹🇷", RUB: "🇷🇺", PKR: "🇵🇰",
};

const CURRENCY_NAME: Record<string, string> = {
  USD: "US Dollar", EUR: "Euro", GBP: "Brit. Pound", INR: "Indian Rupee",
  JPY: "Japanese Yen", CNY: "Chinese Yuan", AUD: "Aus. Dollar",
  CAD: "Can. Dollar", SGD: "Sing. Dollar", AED: "UAE Dirham",
  MYR: "Malaysian Ringgit", HKD: "HK Dollar", CHF: "Swiss Franc",
  KRW: "South Korean Won", BRL: "Brazilian Real", MXN: "Mexican Peso",
};

interface Props {
  data: ExchangeRates;
}

export const CurrencyCard: FC<Props> = ({ data }) => {
  const { base, date, rates } = data;

  return (
    <div className="currency-card">
      {/* Header */}
      <div className="cc-header">
        <div className="cc-header-left">
          <span className="cc-flag">{FLAG[base] ?? "💱"}</span>
          <div>
            <div className="cc-base-code">1 {base}</div>
            <div className="cc-base-name">{CURRENCY_NAME[base] ?? base}</div>
          </div>
        </div>
        <div className="cc-date-badge">
          <span className="cc-date-icon">📅</span>
          <span>{date}</span>
        </div>
      </div>

      {/* Rate Grid */}
      <div className="cc-grid">
        {rates.map(({ currency, rate }) => (
          <div key={currency} className="cc-rate-item">
            <div className="cc-rate-flag">{FLAG[currency] ?? "💱"}</div>
            <div className="cc-rate-info">
              <div className="cc-rate-code">{currency}</div>
              <div className="cc-rate-name">{CURRENCY_NAME[currency] ?? currency}</div>
            </div>
            <div className="cc-rate-value">
              {rate >= 1
                ? rate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })
                : rate.toFixed(6)}
            </div>
          </div>
        ))}
      </div>

      <div className="cc-footer">
        Live rates • Source: @fawazahmed0/currency-api
      </div>
    </div>
  );
};
