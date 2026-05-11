type ProgressIndicatorProps = {
  current: number;
  total: number;
};

export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center gap-2" aria-label={`進行状況 ${current} / ${total}`}>
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
            index < current ? "bg-amber-100 shadow-[0_0_12px_rgba(254,243,199,0.45)]" : "bg-white/12"
          }`}
        />
      ))}
    </div>
  );
}
