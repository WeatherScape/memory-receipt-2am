import { useState } from "react";

type IntroScreenProps = {
  onNext: () => void;
};

const lines = [
  "自動ドアが開く。",
  "店内には、あなた以外だれもいない。",
  "レジ横の小さな紙に、こう書かれていた。",
];

export function IntroScreen({ onNext }: IntroScreenProps) {
  const [visibleLines, setVisibleLines] = useState(1);
  const canProceed = visibleLines >= lines.length;

  function handleTap() {
    if (canProceed) {
      onNext();
      return;
    }

    setVisibleLines((current) => Math.min(lines.length, current + 1));
  }

  return (
    <section className="flex min-h-svh flex-col justify-between px-6 py-7 safe-bottom">
      <div className="pt-4">
        <p className="text-xs tracking-[0.22em] text-slate-300/56">AUTOMATIC DOOR</p>
        <div className="mt-9 space-y-5">
          {lines.slice(0, visibleLines).map((line) => (
            <p key={line} className="animate-fadeUp text-lg leading-8 text-slate-100/92">
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="rounded-[7px] border border-white/12 bg-white/[0.055] p-5 shadow-glow backdrop-blur">
        {canProceed ? (
          <p className="animate-fadeUp text-2xl font-semibold leading-snug text-amber-50">
            いらない記憶、
            <br />
            買い取ります。
          </p>
        ) : (
          <p className="text-sm leading-7 text-slate-300/70">画面をタップすると、蛍光灯の下へ進みます。</p>
        )}
      </div>

      <button
        type="button"
        onClick={handleTap}
        className="w-full rounded-[6px] border border-white/16 bg-white/10 px-5 py-4 text-sm font-semibold text-slate-50 transition hover:bg-white/14 active:scale-[0.99]"
      >
        {canProceed ? "棚を見る" : "店内へ進む"}
      </button>
    </section>
  );
}
