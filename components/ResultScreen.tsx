import { useMemo, useRef, useState } from "react";
import type { ReceiptResult } from "@/types/game";
import { ReceiptCard } from "./ReceiptCard";
import { ProgressIndicator } from "./ProgressIndicator";

type ResultScreenProps = {
  receipt: ReceiptResult;
  onRestart: () => void;
};

export function ResultScreen({ receipt, onRestart }: ResultScreenProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [feedback, setFeedback] = useState("");

  const shareText = useMemo(() => {
    return [
      "深夜2時の記憶レシートを受け取りました。",
      "",
      `買取結果：${receipt.result.purchaseResult}`,
      `返却されたもの：${receipt.result.returnedItem}`,
      "",
      "#深夜2時の記憶レシート",
    ].join("\n");
  }, [receipt]);

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";

    if (navigator.share) {
      await navigator.share({
        title: "深夜2時の記憶レシート",
        text: shareText,
        url,
      });
      return;
    }

    const intent = new URL("https://twitter.com/intent/tweet");
    intent.searchParams.set("text", `${shareText}\n${url}`);
    window.open(intent.toString(), "_blank", "noopener,noreferrer");
  }

  async function handleCopy() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    await navigator.clipboard.writeText(`${shareText}\n${url}`);
    setFeedback("共有文をコピーしました。");
  }

  async function handleSaveImage() {
    if (!cardRef.current) return;

    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#fffdf7",
      });
      const link = document.createElement("a");
      link.download = `memory-receipt-${receipt.receiptNo}.png`;
      link.href = dataUrl;
      link.click();
      setFeedback("画像を書き出しました。");
    } catch {
      setFeedback("画像保存に失敗しました。スクショでもきれいに残せます。");
    }
  }

  return (
    <section className="min-h-svh px-5 py-6 safe-bottom">
      <ProgressIndicator current={6} total={6} />

      <header className="mt-6 text-center">
        <p className="font-mono text-xs tracking-[0.2em] text-amber-100/58">YOUR RECEIPT</p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-50">レシートが発行されました</h1>
      </header>

      <div className="mx-auto mt-6 max-w-[23rem] animate-fadeUp">
        <ReceiptCard receipt={receipt} cardRef={cardRef} />
      </div>

      <div className="mt-6 grid gap-3">
        <button
          type="button"
          onClick={handleShare}
          className="rounded-[6px] border border-slate-50/32 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-950 shadow-glow transition active:scale-[0.99]"
        >
          Xで共有する
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-[6px] border border-white/12 bg-white/[0.065] px-4 py-4 text-sm font-semibold text-slate-50 transition active:scale-[0.99]"
          >
            結果をコピー
          </button>
          <button
            type="button"
            onClick={handleSaveImage}
            className="rounded-[6px] border border-white/12 bg-white/[0.065] px-4 py-4 text-sm font-semibold text-slate-50 transition active:scale-[0.99]"
          >
            画像で保存
          </button>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-[6px] px-5 py-4 text-sm font-semibold text-slate-300/84 transition hover:text-slate-50"
        >
          もう一度入店する
        </button>
      </div>

      {feedback ? (
        <p className="mt-4 text-center text-xs leading-6 text-amber-100/76" role="status">
          {feedback}
        </p>
      ) : null}
    </section>
  );
}
