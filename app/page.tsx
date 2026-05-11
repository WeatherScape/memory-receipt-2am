"use client";

import { useMemo, useState } from "react";
import { ActionSelectScreen } from "@/components/ActionSelectScreen";
import { CounterQuestionScreen } from "@/components/CounterQuestionScreen";
import { IntroScreen } from "@/components/IntroScreen";
import { MemorySelectScreen } from "@/components/MemorySelectScreen";
import { ReceiptPrintingScreen } from "@/components/ReceiptPrintingScreen";
import { ResultScreen } from "@/components/ResultScreen";
import { StartScreen } from "@/components/StartScreen";
import { counterQuestions } from "@/data/results";
import type { ActionType, CounterAnswer, GamePhase, MemoryAction, ReceiptResult } from "@/types/game";
import { generateReceiptResult } from "@/utils/resultEngine";

export default function Home() {
  const [phase, setPhase] = useState<GamePhase>("start");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [actions, setActions] = useState<MemoryAction[]>([]);
  const [receipt, setReceipt] = useState<ReceiptResult | null>(null);

  const question = useMemo(() => {
    const seedSource = selectedIds.join("|") || "default";
    const seed = Array.from(seedSource).reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return counterQuestions[seed % counterQuestions.length];
  }, [selectedIds]);

  function toggleMemory(memoryId: string) {
    setSelectedIds((current) => {
      if (current.includes(memoryId)) {
        return current.filter((id) => id !== memoryId);
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, memoryId];
    });
  }

  function chooseAction(memoryId: string, action: ActionType) {
    setActions((current) => {
      if (current.some((item) => item.memoryId === memoryId)) {
        return current;
      }

      const next = [...current, { memoryId, action }];

      if (next.length >= selectedIds.length) {
        window.setTimeout(() => setPhase("question"), 220);
      }

      return next;
    });
  }

  function answerQuestion(answer: CounterAnswer) {
    const nextReceipt = generateReceiptResult(selectedIds, actions, answer);
    setReceipt(nextReceipt);

    try {
      window.localStorage.setItem("memory-receipt:last", JSON.stringify(nextReceipt));
    } catch {
      // The game still works if storage is unavailable.
    }

    setPhase("printing");
  }

  function restart() {
    setSelectedIds([]);
    setActions([]);
    setReceipt(null);
    setPhase("start");
  }

  return (
    <main className="mx-auto min-h-svh w-full max-w-[430px] overflow-hidden">
      {phase === "start" ? <StartScreen onStart={() => setPhase("intro")} /> : null}
      {phase === "intro" ? <IntroScreen onNext={() => setPhase("memory")} /> : null}
      {phase === "memory" ? (
        <MemorySelectScreen selectedIds={selectedIds} onToggle={toggleMemory} onNext={() => setPhase("action")} />
      ) : null}
      {phase === "action" ? <ActionSelectScreen selectedIds={selectedIds} actions={actions} onChoose={chooseAction} /> : null}
      {phase === "question" ? <CounterQuestionScreen question={question} onAnswer={answerQuestion} /> : null}
      {phase === "printing" ? <ReceiptPrintingScreen onComplete={() => setPhase("result")} /> : null}
      {phase === "result" && receipt ? <ResultScreen receipt={receipt} onRestart={restart} /> : null}
    </main>
  );
}
