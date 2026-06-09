export function hlLine(s: string): string {
  s = s.replace(/^[•\-*>]\s*/,"");
  s = s.replace(/(WHAT|WHY|IMPACT|RISK|FOCUS|ACTION|FINDING|NOTE|RECOMMENDATION):/gi,
    (_: string, g: string) => `<span class="hl-label">${g.toUpperCase()}:</span>`);
  s = s.replace(/([\d,]+\.?\d*\s*(?:M|B|K|%|x)?(?:\s*(?:days?|months?|customers?|rows?))?)/g,
    (m: string) => m.trim().length>1 ? `<span class="hn">${m}</span>` : m);
  s = s.replace(/(highest|leading|top|best|profitable|growth|increase|strong|positive)/gi,
    (m: string) => `<span class="hg">${m}</span>`);
  s = s.replace(/(lowest|loss|decline|unprofitable|risk|drop|fail|delayed?|negative|critical)/gi,
    (m: string) => `<span class="hb">${m}</span>`);
  s = s.replace(/(review|investigate|optimize|consider|monitor|contact)/gi,
    (m: string) => `<span class="hw">${m}</span>`);
  return s;
}