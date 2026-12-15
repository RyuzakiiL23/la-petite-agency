import type { TFunction } from "i18next";
import type { WorkItem } from "@/types/works";

/** Returns the work with its text swapped for the active language (falls back to the data file). */
export function localizeWork(t: TFunction, work: WorkItem): WorkItem {
  const k = `works.items.${work.page}`;
  return {
    ...work,
    title: t(`${k}.title`, { defaultValue: work.title }),
    "The challenge": t(`${k}.challenge`, { defaultValue: work["The challenge"] }),
    "The work": t(`${k}.work`, { defaultValue: work["The work"] }),
    "The result": t(`${k}.result`, { defaultValue: work["The result"] }),
  };
}
