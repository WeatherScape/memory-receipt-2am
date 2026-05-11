import type { RefObject } from "react";
import type { ReceiptResult } from "@/types/game";
import { getActionLabel } from "@/utils/resultEngine";

type ReceiptCardProps = {
  receipt: ReceiptResult;
  cardRef?: RefObject<HTMLDivElement | null>;
};

export function ReceiptCard({ receipt, cardRef }: ReceiptCardProps) {
  return (
    <div ref={cardRef} className="receipt-paper overflow-hidden rounded-[6px] shadow-receipt">
      <div className="px-5 pb-6 pt-4">
        <div className="border-b border-dashed border-slate-900/35 pb-4 text-center font-mono">
          <p className="text-[11px] tracking-[0.16em]">OPEN 02:00 / CLOSED 03:00</p>
          <h2 className="mt-3 text-xl font-black tracking-normal">深夜2時の記憶レシート</h2>
          <p className="mt-2 text-[11px]">RECEIPT No. {receipt.receiptNo}</p>
          <p className="text-[11px]">TIME {receipt.receiptTime}</p>
        </div>

        <div className="space-y-4 border-b border-dashed border-slate-900/35 py-5">
          <ReceiptBlock label="買取結果" value={receipt.result.purchaseResult} />
          <ReceiptBlock label="返却されたもの" value={receipt.result.returnedItem} />
          <ReceiptBlock label="値段がつかなかった記憶" value={receipt.result.pricelessMemory} />
          <ReceiptBlock label="持ち帰ったもの" value={receipt.result.takeHomeItem} />
        </div>

        <div className="border-b border-dashed border-slate-900/35 py-5">
          <p className="font-mono text-[11px] tracking-[0.16em] text-slate-700">YOUR TYPE</p>
          <h3 className="mt-2 text-2xl font-black leading-tight text-slate-950">{receipt.result.title}</h3>
          <p className="mt-4 text-sm font-medium leading-7 text-slate-800">{receipt.result.clerkMessage}</p>
        </div>

        <div className="border-b border-dashed border-slate-900/35 py-4 font-mono text-[11px] text-slate-800">
          <p className="mb-2 tracking-[0.16em] text-slate-600">DETAILS</p>
          {receipt.selectedItems.map((item) => (
            <div key={`${item.label}-${item.action}`} className="flex items-start justify-between gap-3 py-1">
              <span className="leading-5">{item.label}</span>
              <span className="shrink-0">{getActionLabel(item.action)}</span>
            </div>
          ))}
          <div className="mt-2 flex items-start justify-between gap-3 py-1">
            <span className="leading-5">{receipt.questionLine}</span>
            <span className="shrink-0">返却</span>
          </div>
        </div>

        <div className="py-4">
          <div className="barcode" aria-label="あなたの記憶バーコード" />
          <p className="mt-2 text-center font-mono text-[10px] tracking-[0.16em] text-slate-700">
            MEMORY BARCODE / {receipt.result.tone.toUpperCase()}
          </p>
        </div>

        <div className="text-center">
          <div className="flex flex-wrap justify-center gap-2">
            {receipt.result.hashtags.map((tag) => (
              <span key={tag} className="font-mono text-[10px] text-slate-700">
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-slate-700">
            またのご来店をお待ちしています。
            <br />
            ただし、無理に忘れなくて大丈夫です。
          </p>
        </div>
      </div>
    </div>
  );
}

type ReceiptBlockProps = {
  label: string;
  value: string;
};

function ReceiptBlock({ label, value }: ReceiptBlockProps) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-600">{label}</p>
      <p className="mt-1 text-base font-bold leading-7 text-slate-950">{value}</p>
    </div>
  );
}
