import { AnimatePresence, motion } from "framer-motion";
import { X, ShieldCheck } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  closeLegalModal,
  openLegalModal,
  pushToast,
  type LegalTab,
} from "@/store/slices/uiSlice";
import { Button } from "@/components/ui/button";

export function LegalPrivacyModal() {
  const dispatch = useAppDispatch();
  const { legalModalOpen, legalTab } = useAppSelector((s) => s.ui);

  return (
    <AnimatePresence>
      {legalModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            className="flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) text-(--text-primary) shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-(--border-subtle) px-6 py-4">
              <div>
                <h3 className="text-lg font-extrabold">
                  UK Banking Terms, Privacy &amp; Safeguarding
                </h3>
                <p className="text-[11px] text-(--text-muted)">
                  Effective 28 November 2026 · England &amp; Wales · ICO Reg.
                  ZB849201
                </p>
              </div>
              <button
                type="button"
                onClick={() => dispatch(closeLegalModal())}
                className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-(--border-subtle) bg-(--surface-muted) px-6 py-2.5">
              {(
                [
                  ["privacy", "UK GDPR Privacy"],
                  ["terms", "Bank Terms & Conditions"],
                  ["fscs", "FSCS & Complaints"],
                  ["cookies", "Cookies & Security"],
                ] as [LegalTab, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => dispatch(openLegalModal(id))}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    legalTab === id
                      ? "bg-brand-black text-brand-lime dark:bg-brand-lime dark:text-brand-black"
                      : "text-(--text-muted) hover:text-(--text-primary)"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="space-y-4 overflow-y-auto p-6 text-xs leading-relaxed">
              {legalTab === "privacy" && (
                <>
                  <div>
                    <h4 className="text-sm font-extrabold">
                      1. Data Controller &amp; DPO Contact
                    </h4>
                    <p className="mt-1 text-(--text-muted)">
                      FinPulse UK Technologies Ltd (Company No. 14928371, 25
                      Cabot Square, Canary Wharf, London E14 4QZ) acts as Data
                      Controller under the UK GDPR and Data Protection Act 2018.
                      Contact our Data Protection Officer at{" "}
                      <span className="font-mono">dpo@finpulse.co.uk</span>.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold">
                      2. Personal &amp; Financial Data Processed
                    </h4>
                    <p className="mt-1 text-(--text-muted)">
                      Identity details (legal name, UK email, +44 mobile,
                      deterministic Account ID), account coordinates (UK Sort
                      Code, 8-digit Account Number, Open Banking AIS tokens),
                      transaction histories, HMRC VAT references, and device
                      fraud-prevention signals.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold">
                      3. Retention &amp; Your UK GDPR Rights
                    </h4>
                    <p className="mt-1 text-(--text-muted)">
                      Transaction and KYC records are retained for 6 years
                      following account closure under UK Money Laundering
                      Regulations 2017 and HMRC statutory rules. You hold rights
                      of access (SAR), rectification, erasure, restriction, data
                      portability (CSV/JSON), and escalation to the Information
                      Commissioner’s Office (ico.org.uk).
                    </p>
                  </div>
                </>
              )}

              {legalTab === "terms" && (
                <>
                  <div>
                    <h4 className="text-sm font-extrabold">
                      1. Eligibility &amp; UK Current Account Operation
                    </h4>
                    <p className="mt-1 text-(--text-muted)">
                      Personal accounts are available to UK residents aged 18+.
                      Each account is issued a dedicated UK Sort Code and
                      8-digit Account Number supporting Faster Payments, BACS
                      Direct Debits, and Standing Orders.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold">
                      2. Faster Payments, Direct Debit Guarantee &amp; APP Fraud
                      Protection
                    </h4>
                    <p className="mt-1 text-(--text-muted)">
                      Domestic GBP Faster Payments settle near-instantly up to
                      £250,000 per payment. Direct Debits are protected by the
                      UK Direct Debit Guarantee. Authorised Push Payment (APP)
                      scams are handled in accordance with UK Payment Systems
                      Regulator (PSR) mandatory reimbursement rules (up to
                      £85,000, subject to standard consumer caution).
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold">
                      3. Fees, Interest &amp; Intellectual Property
                    </h4>
                    <p className="mt-1 text-(--text-muted)">
                      0.0% FX markup on interbank GBP/EUR card spend. UK Savings
                      Pots accrue variable interest calculated daily and paid
                      monthly (up to 4.80% AER). All software, branding, and UI
                      systems remain the exclusive copyright of FinPulse UK
                      Technologies Ltd.
                    </p>
                  </div>
                </>
              )}

              {legalTab === "fscs" && (
                <>
                  <div className="flex items-start gap-3 rounded-2xl bg-(--surface-muted) p-4">
                    <ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-brand-lime" />
                    <div>
                      <h4 className="text-sm font-extrabold">
                        FSCS £85,000 Deposit Protection
                      </h4>
                      <p className="mt-1 text-(--text-muted)">
                        Eligible deposits held with UK-authorised partner banks
                        are protected by the Financial Services Compensation
                        Scheme (FSCS) up to £85,000 per eligible depositor
                        (£170,000 for joint accounts) and up to £1,000,000 for
                        temporary high balances for 6 months.
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold">
                      Complaints &amp; Financial Ombudsman Service
                    </h4>
                    <p className="mt-1 text-(--text-muted)">
                      If you are dissatisfied with our service, contact
                      complaints@finpulse.co.uk. We issue a final response
                      within 15 business days for payment disputes (8 weeks
                      otherwise). Eligible customers may refer unresolved
                      disputes free of charge to the UK Financial Ombudsman
                      Service (financial-ombudsman.org.uk).
                    </p>
                  </div>
                </>
              )}

              {legalTab === "cookies" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-2xl bg-(--surface-muted) p-3.5">
                    <div>
                      <p className="font-bold">
                        Strictly Necessary Security &amp; SCA Storage
                      </p>
                      <p className="text-[11px] text-(--text-muted)">
                        TLS 1.3 session tokens, Strong Customer Authentication
                        (3DS2), and CSRF protection.
                      </p>
                    </div>
                    <span className="rounded-full bg-brand-black px-2.5 py-1 text-[11px] font-bold text-brand-lime">
                      Always On
                    </span>
                  </div>
                  <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-(--surface-muted) p-3.5">
                    <div>
                      <p className="font-bold">
                        Theme &amp; Accessibility Preferences
                      </p>
                      <p className="text-[11px] text-(--text-muted)">
                        Stores Light/Dark/System theme and cursor ripple
                        settings locally.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="size-4 accent-brand-lime"
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-(--border-subtle) px-6 py-3.5 text-[11px]">
              <span className="text-(--text-muted)">
                © 2026 FinPulse UK Technologies Ltd · All Rights Reserved
              </span>
              <Button
                size="sm"
                variant="lime"
                onClick={() => {
                  dispatch(closeLegalModal());
                  dispatch(pushToast("Legal & privacy preferences saved"));
                }}
              >
                Accept &amp; Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
