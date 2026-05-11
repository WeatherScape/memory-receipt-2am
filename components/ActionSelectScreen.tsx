import { memories } from "@/data/memories";
import type { ActionType, MemoryAction } from "@/types/game";
import { getActionLabel } from "@/utils/resultEngine";
import { ProgressIndicator } from "./ProgressIndicator";

type ActionSelectScreenProps = {
  selectedIds: string[];
  actions: MemoryAction[];
  onChoose: (memoryId: string, action: ActionType) => void;
};

const actionDescriptions: Record<ActionType, string> = {
  sell: "手放したい",
  warm: "もう一度意味を見つけたい",
  carry: "まだ自分の一部として持っていたい",
};

const actionClassNames: Record<ActionType, string> = {
  sell: "border-sky-100/28 bg-sky-100/10 text-sky-50",
  warm: "border-amber-100/36 bg-amber-100/12 text-amber-50",
  carry: "border-emerald-100/24 bg-emerald-100/10 text-emerald-50",
};

export function ActionSelectScreen({ selectedIds, actions, onChoose }: ActionSelectScreenProps) {
  const currentIndex = Math.min(actions.length, selectedIds.length - 1);
  const currentMemory = memories.find((memory) => memory.id === selectedIds[currentIndex]);
  const lastAction = actions[actions.length - 1]?.action;

  if (!currentMemory) return null;

  return (
    <section className="flex min-h-svh flex-col px-5 py-6 safe-bottom">
      <ProgressIndicator current={3} total={6} />

      <header className="mt-6">
        <p className="text-xs tracking-[0.2em] text-amber-100/60">AT THE COUNTER</p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-50">この記憶、どうされますか？</h2>
        <p className="mt-3 text-sm leading-7 text-slate-300/74">
          {currentIndex + 1}点目の記憶を、レジでお預かりします。
        </p>
      </header>

      <div
        className={`relative mt-8 overflow-hidden rounded-[8px] border border-white/14 bg-white/[0.065] p-5 ${
          lastAction === "warm" ? "animate-warmGlow" : ""
        }`}
      >
        {lastAction === "sell" ? <span className="absolute inset-x-0 top-0 h-20 bg-sky-100/12 blur-xl animate-scanLine" /> : null}
        <p className="font-mono text-[11px] tracking-[0.18em] text-slate-300/50">ITEM {String(currentIndex + 1).padStart(2, "0")}</p>
        <h3 className="mt-4 text-2xl font-semibold leading-snug text-slate-50">{currentMemory.label}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300/70">{currentMemory.description}</p>
      </div>

      <div className="mt-6 grid gap-3">
        {(["sell", "warm", "carry"] as ActionType[]).map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => onChoose(currentMemory.id, action)}
            className={`rounded-[7px] border p-4 text-left transition active:scale-[0.99] ${actionClassNames[action]}`}
          >
            <span className="block text-lg font-semibold">{getActionLabel(action)}</span>
            <span className="mt-1 block text-xs leading-6 opacity-72">{actionDescriptions[action]}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto pt-8">
        <div className="rounded-[6px] border border-white/10 bg-black/18 px-4 py-3 font-mono text-xs text-slate-300/68">
          {actions.length}/3 点 処理済み
        </div>
      </div>
    </section>
  );
}
