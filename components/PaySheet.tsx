"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { inr } from "@/lib/format";
import { paymentRef, type Payment } from "@/lib/orders";
import { DEMO_NOTE } from "@/lib/shop";

/*
 * DEMO payment sheet. It walks through the same steps as a real one (choose an app
 * or card, wait for approval, confirmed) but nothing is sent anywhere and no money
 * moves. The card form is filled with a well-known test card and can't be edited, so
 * nobody types a real card number into it.
 */

const APPS = ["Google Pay", "PhonePe", "Paytm", "BHIM"];
type Stage = { at: "choose" } | { at: "waiting"; via: string } | { at: "done"; via: string };

export default function PaySheet({ method, total, onPaid, onClose }: { method: "upi" | "card" | null; total: number; onPaid: (p: Payment) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [stage, setStage] = useState<Stage>({ at: "choose" });
  const [upi, setUpi] = useState("");
  const [upiError, setUpiError] = useState("");
  // keep showing the last method while the sheet slides away
  const [shown, setShown] = useState<"upi" | "card">("upi");
  if (method && method !== shown) setShown(method);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (method && !d.open) d.showModal();
    if (!method && d.open) d.close();
  }, [method]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const reset = useCallback(() => {
    clearTimeout(timer.current);
    setStage({ at: "choose" });
    setUpiError("");
    onClose();
  }, [onClose]);

  const settle = (via: string) => {
    clearTimeout(timer.current);
    onPaid({ method: shown, label: via, ref: paymentRef() });
  };
  const pay = (via: string) => {
    setStage({ at: "waiting", via });
    timer.current = setTimeout(() => {
      setStage({ at: "done", via });
      timer.current = setTimeout(() => settle(via), 1300);
    }, 2600);
  };

  const field = "h-12 w-full rounded-xl max-sm:rounded-none border border-line bg-shell px-4 tabular-nums text-stone";
  return (
    <dialog
      ref={dialog}
      aria-labelledby="pay-title"
      className="sheet middle"
      onClose={() => (stage.at === "done" ? method && settle(stage.via) : method && reset())}
      onCancel={(e) => stage.at === "done" && e.preventDefault()}
      onClick={(e) => e.target === e.currentTarget && stage.at === "choose" && dialog.current?.close()}
    >
      <div className="px-6 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] pt-5">
        <div className="flex items-start justify-between gap-4">
          <h2 id="pay-title" className="shout font-display text-3xl max-sm:[--shout:2.25rem]">
            Pay <span className="bold font-sans max-sm:text-[2.25rem] text-[1.625rem] font-semibold tabular-nums">{inr(total)}</span>
          </h2>
          {stage.at !== "done" && (
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Cancel payment" className="-mr-2 -mt-1 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-shell">
              <X size={20} aria-hidden />
            </button>
          )}
        </div>

        <div className="min-h-[19.5rem] pt-5">
          {stage.at === "choose" && shown === "upi" && (
            <>
              <ul className="divide-y divide-line border-y border-line">
                {APPS.map((a) => (
                  <li key={a}>
                    <button type="button" onClick={() => pay(a)} className="flex h-[3.25rem] w-full items-center justify-between text-left font-medium transition-colors hover:text-leaf">
                      {a}
                      <ChevronRight size={18} aria-hidden className="text-stone" />
                    </button>
                  </li>
                ))}
              </ul>
              <form
                noValidate
                className="mt-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!/^[\w.-]{2,}@[a-z]{2,}$/i.test(upi.trim())) return setUpiError("A UPI ID looks like name@bank.");
                  pay(upi.trim());
                }}
              >
                <label htmlFor="upi-id" className="text-sm font-medium">
                  Or use your UPI ID
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="upi-id"
                    value={upi}
                    onChange={(e) => {
                      setUpi(e.target.value);
                      setUpiError("");
                    }}
                    placeholder="name@bank"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    aria-invalid={!!upiError}
                    aria-describedby={upiError ? "upi-error" : undefined}
                    className={`h-12 min-w-0 flex-1 rounded-xl max-sm:rounded-none border bg-white px-4 outline-none placeholder:text-stone/60 focus:border-leaf ${upiError ? "border-alert" : "border-ink/25"}`}
                  />
                  <button type="submit" className="btn btn-leaf">
                    Pay
                  </button>
                </div>
                {upiError && (
                  <p id="upi-error" role="alert" className="mt-1.5 text-sm text-alert">
                    {upiError}
                  </p>
                )}
              </form>
            </>
          )}

          {stage.at === "choose" && shown === "card" && (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                pay("Card ending 1111");
              }}
            >
              <label className="block text-sm font-medium">
                Card number
                <input readOnly value="4111 1111 1111 1111" className={`${field} mt-1.5 font-normal`} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm font-medium">
                  Expiry
                  <input readOnly value="12 / 30" className={`${field} mt-1.5 font-normal`} />
                </label>
                <label className="block text-sm font-medium">
                  CVV
                  <input readOnly value="123" className={`${field} mt-1.5 font-normal`} />
                </label>
              </div>
              <p className="pt-1 text-sm text-stone">A test card is filled in for you. Please don&apos;t use a real one here.</p>
              <button type="submit" className="btn btn-leaf !mt-5 w-full">
                Pay {inr(total)}
              </button>
            </form>
          )}

          {stage.at !== "choose" && (
            <div role="status" className="flex min-h-[19.5rem] flex-col items-center justify-center pb-6 text-center">
              <svg viewBox="0 0 64 64" aria-hidden className={`h-16 w-16 ${stage.at === "waiting" ? "[animation:turn_1.1s_linear_infinite]" : ""}`}>
                <circle cx="32" cy="32" r="28" fill={stage.at === "done" ? "#0F4A36" : "none"} stroke={stage.at === "done" ? "#0F4A36" : "#DCE0D9"} strokeWidth="4" />
                {stage.at === "waiting" && <path d="M32 4a28 28 0 0 1 28 28" fill="none" stroke="#0F4A36" strokeWidth="4" strokeLinecap="round" />}
                {stage.at === "done" && <path d="M22 33l7 7 13-15" fill="none" stroke="#FAFAF8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="[animation:tick_420ms_ease-out_120ms_both]" style={{ strokeDasharray: 30 }} />}
              </svg>
              <p className="bold mt-5 text-lg font-semibold max-sm:text-xl">{stage.at === "done" ? "Payment received" : shown === "card" ? "Checking with your bank" : "Waiting for your approval"}</p>
              <p className="mt-1 max-w-[30ch] text-stone">{stage.at === "done" ? "Placing your order now." : shown === "card" ? "This takes a few seconds." : `Open ${stage.via.includes("@") ? "your UPI app" : stage.via} and approve ${inr(total)}.`}</p>
            </div>
          )}
        </div>
        <p className="border-t border-line pt-3.5 text-center text-sm text-stone">{DEMO_NOTE}</p>
      </div>
    </dialog>
  );
}
