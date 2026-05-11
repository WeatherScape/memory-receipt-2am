import { memories } from "@/data/memories";
import { results } from "@/data/results";
import type {
  ActionType,
  CounterAnswer,
  MemoryAction,
  MemoryItem,
  MemoryTag,
  ReceiptLineItem,
  ReceiptResult,
} from "@/types/game";

const tags: MemoryTag[] = [
  "strength",
  "regret",
  "dream",
  "loneliness",
  "expectation",
  "kindness",
  "change",
  "farewell",
];

const actionLabels: Record<ActionType, string> = {
  sell: "売る",
  warm: "温める",
  carry: "持ち帰る",
};

const actionBoosts: Record<ActionType, Partial<Record<MemoryTag, number>>> = {
  sell: { regret: 1.4, farewell: 1.6, expectation: 1.1 },
  warm: { kindness: 1.4, dream: 1.6, change: 1.2 },
  carry: { loneliness: 1.2, dream: 1.3, strength: 1.5 },
};

const tagPriority: MemoryTag[] = [
  "dream",
  "kindness",
  "change",
  "loneliness",
  "strength",
  "farewell",
  "regret",
  "expectation",
];

export function getActionLabel(action: ActionType) {
  return actionLabels[action];
}

export function createEmptyScore(): Record<MemoryTag, number> {
  return tags.reduce(
    (score, tag) => ({
      ...score,
      [tag]: 0,
    }),
    {} as Record<MemoryTag, number>,
  );
}

export function generateReceiptResult(
  selectedMemoryIds: string[],
  actions: MemoryAction[],
  answer: CounterAnswer,
): ReceiptResult {
  const score = createEmptyScore();
  const memoryById = new Map(memories.map((memory) => [memory.id, memory]));

  selectedMemoryIds.forEach((id) => {
    const memory = memoryById.get(id);
    if (!memory) return;

    memory.tags.forEach((tag) => {
      score[tag] += memory.weight;
    });
  });

  actions.forEach(({ memoryId, action }) => {
    const memory = memoryById.get(memoryId);
    if (!memory) return;

    memory.tags.forEach((tag) => {
      score[tag] += memory.weight * 0.7;
    });

    Object.entries(actionBoosts[action]).forEach(([tag, value]) => {
      score[tag as MemoryTag] += value ?? 0;
    });
  });

  Object.entries(answer.tags).forEach(([tag, value]) => {
    score[tag as MemoryTag] += value ?? 0;
  });

  const result = selectResult(score);
  const seed = buildSeed(selectedMemoryIds, actions, answer.id);

  return {
    result,
    receiptNo: createReceiptNo(seed),
    receiptTime: createReceiptTime(seed),
    selectedItems: createLineItems(selectedMemoryIds, actions, memoryById),
    questionLine: answer.receiptLine,
    score,
  };
}

function selectResult(score: Record<MemoryTag, number>) {
  const sortedTags = [...tags].sort((a, b) => {
    const diff = score[b] - score[a];
    if (diff !== 0) return diff;
    return tagPriority.indexOf(a) - tagPriority.indexOf(b);
  });

  const [primary, secondary] = sortedTags;

  const ranked = results
    .map((result, index) => {
      const matchScore = result.dominantTags.reduce((sum, tag, tagIndex) => {
        const weight = tagIndex === 0 ? 2 : 1;
        return sum + score[tag] * weight;
      }, 0);
      const primaryBonus = result.dominantTags.includes(primary) ? 4 : 0;
      const secondaryBonus = result.dominantTags.includes(secondary) ? 1.5 : 0;

      return {
        result,
        rank: matchScore + primaryBonus + secondaryBonus - index * 0.001,
      };
    })
    .sort((a, b) => b.rank - a.rank);

  return ranked[0].result;
}

function createLineItems(
  selectedMemoryIds: string[],
  actions: MemoryAction[],
  memoryById: Map<string, MemoryItem>,
): ReceiptLineItem[] {
  const actionByMemory = new Map(actions.map((item) => [item.memoryId, item.action]));

  return selectedMemoryIds.flatMap((id) => {
    const memory = memoryById.get(id);
    const action = actionByMemory.get(id);

    if (!memory || !action) return [];

    return {
      label: memory.label,
      action,
    };
  });
}

function buildSeed(selectedMemoryIds: string[], actions: MemoryAction[], answerId: string) {
  const source = [
    ...selectedMemoryIds,
    ...actions.map((item) => `${item.memoryId}:${item.action}`),
    answerId,
    new Date().toDateString(),
    String(Date.now()).slice(-5),
  ].join("|");

  return Array.from(source).reduce((hash, char) => {
    return (hash * 31 + char.charCodeAt(0)) % 10000000;
  }, 17);
}

function createReceiptNo(seed: number) {
  const left = String(seed % 10000).padStart(4, "0");
  const right = String((seed * 73) % 100000).padStart(5, "0");

  return `02-${left}-${right}`;
}

function createReceiptTime(seed: number) {
  const minute = String(seed % 60).padStart(2, "0");
  const second = String((seed * 7) % 60).padStart(2, "0");

  return `02:${minute}:${second}`;
}
