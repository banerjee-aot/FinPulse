export interface PasswordCheckResult {
  rules: {
    len: boolean;
    case: boolean;
    num: boolean;
    sym: boolean;
  };
  score: number;
  isStrong: boolean;
}

export function evaluatePasswordStrength(pw: string): PasswordCheckResult {
  const rules = {
    len: pw.length >= 8,
    case: /[A-Z]/.test(pw) && /[a-z]/.test(pw),
    num: /[0-9]/.test(pw),
    sym: /[^A-Za-z0-9]/.test(pw),
  };
  const score = Object.values(rules).filter(Boolean).length;
  return { rules, score, isStrong: score === 4 };
}
