import type { CounterAnswer, CounterQuestion } from "@/types/game";
import { ProgressIndicator } from "./ProgressIndicator";

type CounterQuestionScreenProps = {
  question: CounterQuestion;
  onAnswer: (answer: CounterAnswer) => void;
};

export function CounterQuestionScreen({ question, onAnswer }: CounterQuestionScreenProps) {
  return (
    <section className="flex min-h-svh flex-col px-5 py-6 safe-bottom">
      <ProgressIndicator current={4} total={6} />

      <div className="mt-10 rounded-[8px] border border-white/12 bg-white/[0.055] p-5 shadow-glow">
        <p className="font-mono text-[11px] tracking-[0.2em] text-amber-100/56">COUNTER NOTE</p>
        <h2 className="mt-5 text-2xl font-semibold leading-snug text-slate-50">{question.text}</h2>
        <p className="mt-4 text-sm leading-7 text-slate-300/72">
          店員はいない。けれど、レジの奥から紙だけが一枚すべってきた。
        </p>
      </div>

      <div className="mt-6 grid gap-3">
        {question.answers.map((answer) => (
          <button
            key={answer.id}
            type="button"
            onClick={() => onAnswer(answer)}
            className="rounded-[7px] border border-white/12 bg-white/[0.065] px-4 py-4 text-left text-sm font-medium leading-6 text-slate-50 transition hover:border-amber-100/30 hover:bg-amber-100/10 active:scale-[0.99]"
          >
            {answer.label}
          </button>
        ))}
      </div>

      <p className="mt-auto pt-8 text-center text-xs leading-6 text-slate-400/70">
        値段がつかない記憶ほど、捨てにくいものです。
      </p>
    </section>
  );
}
