import { useEffect, useState } from "react";
import { ProgressIndicator } from "./ProgressIndicator";

type ReceiptPrintingScreenProps = {
  onComplete: () => void;
};

const messages = [
  "記憶を査定しています...",
  "値段がつかなかった記憶を返却しています...",
  "レシートを印字しています...",
];

export function ReceiptPrintingScreen({ onComplete }: ReceiptPrintingScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const messageTimer = window.setInterval(() => {
      setMessageIndex((current) => Math.min(messages.length - 1, current + 1));
    }, 760);

    const completeTimer = window.setTimeout(onComplete, 2600);

    return () => {
      window.clearInterval(messageTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <section className="flex min-h-svh flex-col px-5 py-6 safe-bottom">
      <ProgressIndicator current={5} total={6} />

      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="w-full max-w-[19rem] rounded-t-[10px] border border-white/12 bg-black/36 p-4 shadow-glow">
          <div className="h-2 rounded-full bg-slate-50/80 shadow-glow" />
          <div className="mx-auto mt-5 w-[78%] overflow-hidden rounded-b-[5px] bg-[#f7f2e8] shadow-receipt">
            <div className="animate-receiptPrint receipt-paper mx-auto w-full px-5 py-5 font-mono text-xs text-slate-900">
              <p>MEMORY RECEIPT</p>
              <p>02:--:--</p>
              <p>査定中</p>
              <p>................</p>
              <p>PRINTING...</p>
            </div>
          </div>
        </div>

        <p className="mt-8 min-h-12 text-center text-sm leading-7 text-slate-200/82">{messages[messageIndex]}</p>
      </div>
    </section>
  );
}
