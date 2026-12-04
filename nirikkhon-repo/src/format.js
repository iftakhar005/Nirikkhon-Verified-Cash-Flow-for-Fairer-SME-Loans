// Formatting helpers. Bangladeshi digit grouping: 2,80,000 (lakh style).

export function groupBD(n) {
  const neg = n < 0;
  const s = String(Math.round(Math.abs(n)));
  if (s.length <= 3) return (neg ? '-' : '') + s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (neg ? '-' : '') + rest + ',' + last3;
}

export const tk = (n) => 'Tk ' + groupBD(n);

export function lakh(n, digits = 1) {
  return 'Tk ' + (n / 100000).toFixed(digits) + ' lakh';
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const bnDigits = (str) => String(str).replace(/[0-9]/g, (d) => BN_DIGITS[+d]);

// Standard annuity (EMI) formula: P * r * (1+r)^n / ((1+r)^n - 1)
export function emi(principal, annualRate, months) {
  const r = annualRate / 12;
  const k = Math.pow(1 + r, months);
  return (principal * r * k) / (k - 1);
}

export function principalFromEmi(instalment, annualRate, months) {
  const r = annualRate / 12;
  const k = Math.pow(1 + r, months);
  return (instalment * (k - 1)) / (r * k);
}

export function nowStamp() {
  const d = new Date();
  const pad = (x) => String(x).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${pad(d.getDate())} ${months[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
