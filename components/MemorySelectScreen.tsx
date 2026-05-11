import { memories } from "@/data/memories";
import type { MemoryItem } from "@/types/game";
import { ProgressIndicator } from "./ProgressIndicator";

type MemorySelectScreenProps = {
  selectedIds: string[];
  onToggle: (memoryId: string) => void;
  onNext: () => void;
};

export function MemorySelectScreen({ selectedIds, onToggle, onNext }: MemorySelectScreenProps) {
  const selectedCount = selectedIds.length;
  const ready = selectedCount === 3;

  return (
    <section className="min-h-svh px-5 py-6 safe-bottom">
      <ProgressIndicator current={2} total={6} />

      <header className="mt-6">
        <p className="text-xs tracking-[0.2em] text-amber-100/60">MEMORY SHELF</p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-50">棚から記憶を選ぶ</h2>
        <p className="mt-3 text-sm leading-7 text-slate-300/74">
          棚から、買い取ってほしい記憶を3点までお持ちください。
        </p>
        <div className="mt-4 rounded-[6px] border border-white/10 bg-black/18 px-4 py-3 font-mono text-xs text-amber-50/86">
          {selectedCount}/3 点 お預かり中
        </div>
      </header>

      <div className="mt-5 grid gap-3">
        {memories.map((memory) => (
          <MemoryCard
            key={memory.id}
            memory={memory}
            selected={selectedIds.includes(memory.id)}
            disabled={!selectedIds.includes(memory.id) && selectedCount >= 3}
            onToggle={onToggle}
          />
        ))}
      </div>

      <div className="sticky bottom-0 -mx-5 mt-6 bg-gradient-to-t from-[#05060A] via-[#05060A]/95 to-transparent px-5 pb-1 pt-7">
        <button
          type="button"
          onClick={onNext}
          disabled={!ready}
          className="w-full rounded-[6px] border border-amber-100/30 bg-amber-100 px-5 py-4 text-sm font-semibold text-slate-950 shadow-glow transition enabled:active:scale-[0.99] disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-white/10 disabled:text-slate-400"
        >
          レジへ持っていく
        </button>
      </div>
    </section>
  );
}

type MemoryCardProps = {
  memory: MemoryItem;
  selected: boolean;
  disabled: boolean;
  onToggle: (memoryId: string) => void;
};

function MemoryCard({ memory, selected, disabled, onToggle }: MemoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(memory.id)}
      disabled={disabled}
      className={`relative rounded-[7px] border p-4 text-left transition ${
        selected
          ? "border-amber-100/60 bg-amber-100/[0.14] shadow-[0_0_28px_rgba(254,243,199,0.16)]"
          : "border-white/10 bg-white/[0.055] hover:border-white/20 hover:bg-white/[0.075]"
      } ${disabled ? "opacity-40" : ""}`}
    >
      <span className="absolute right-3 top-3 font-mono text-[10px] text-slate-300/44">
        {selected ? "PRINTED" : "SHELF"}
      </span>
      <span className="block pr-16 text-base font-medium text-slate-50">{memory.label}</span>
      <span className="mt-2 block text-xs leading-6 text-slate-300/68">{memory.description}</span>
    </button>
  );
}
