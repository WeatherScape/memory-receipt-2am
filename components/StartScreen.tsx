type StartScreenProps = {
  onStart: () => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <section className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden px-6 py-7 safe-bottom">
      <div className="absolute left-1/2 top-12 h-28 w-72 -translate-x-1/2 rounded-full bg-slate-100/20 blur-3xl" />
      <div className="absolute left-1/2 top-28 h-16 w-[78%] -translate-x-1/2 rounded-[3px] bg-slate-50/80 shadow-glow" />
      <div className="absolute left-8 top-44 h-[46vh] w-1 bg-white/10" />
      <div className="absolute right-8 top-44 h-[46vh] w-1 bg-white/10" />
      <div className="absolute bottom-28 left-1/2 h-40 w-[88%] -translate-x-1/2 rounded-t-[2rem] border border-white/10 bg-black/15 blur-[1px]" />

      <div className="relative z-10 mt-8 animate-fadeUp">
        <p className="mb-4 inline-flex rounded-full border border-amber-100/20 bg-amber-100/10 px-3 py-1 text-[11px] tracking-[0.18em] text-amber-100/80">
          OPEN 02:00 - 03:00
        </p>
        <h1 className="max-w-[11em] text-[2.9rem] font-semibold leading-[1.04] tracking-normal text-slate-50">
          深夜2時の
          <br />
          記憶レシート
        </h1>
      </div>

      <div className="relative z-10 animate-fadeUp [animation-delay:160ms]">
        <p className="mb-3 text-2xl font-medium text-amber-50">いらない記憶、買い取ります。</p>
        <p className="max-w-[23rem] text-sm leading-7 text-slate-200/78">
          午前2時だけ開く、記憶のコンビニ。
          <br />
          棚に並ぶのは、忘れたかった夜と、捨てきれなかった願い。
        </p>
      </div>

      <div className="relative z-10 animate-fadeUp [animation-delay:260ms]">
        <button
          type="button"
          onClick={onStart}
          className="group relative w-full overflow-hidden rounded-[6px] border border-slate-50/45 bg-slate-50 px-5 py-4 text-base font-semibold text-slate-950 shadow-glow transition active:scale-[0.99]"
        >
          <span className="absolute inset-y-0 left-0 w-16 bg-white/70 blur-md transition group-hover:translate-x-[22rem]" />
          <span className="relative">入店する</span>
        </button>
        <p className="mt-4 text-center text-xs leading-6 text-slate-300/66">
          1〜3分で終わる、深夜の短編ゲーム
        </p>
      </div>
    </section>
  );
}
