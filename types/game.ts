export type MemoryTag =
  | "strength"
  | "regret"
  | "dream"
  | "loneliness"
  | "expectation"
  | "kindness"
  | "change"
  | "farewell";

export type ActionType = "sell" | "warm" | "carry";

export type GamePhase =
  | "start"
  | "intro"
  | "memory"
  | "action"
  | "question"
  | "printing"
  | "result";

export type MemoryItem = {
  id: string;
  label: string;
  description: string;
  tags: MemoryTag[];
  weight: number;
};

export type MemoryAction = {
  memoryId: string;
  action: ActionType;
};

export type CounterAnswer = {
  id: string;
  label: string;
  tags: Partial<Record<MemoryTag, number>>;
  receiptLine: string;
};

export type CounterQuestion = {
  id: string;
  text: string;
  answers: CounterAnswer[];
};

export type ResultType = {
  id: string;
  title: string;
  purchaseResult: string;
  returnedItem: string;
  pricelessMemory: string;
  takeHomeItem: string;
  clerkMessage: string;
  hashtags: string[];
  tone: string;
  dominantTags: MemoryTag[];
};

export type ReceiptLineItem = {
  label: string;
  action: ActionType;
};

export type ReceiptResult = {
  result: ResultType;
  receiptNo: string;
  receiptTime: string;
  selectedItems: ReceiptLineItem[];
  questionLine: string;
  score: Record<MemoryTag, number>;
};
