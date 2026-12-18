"use client";

import Image from "next/image";
import { Info, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import * as stylex from "@stylexjs/stylex";
import { ChallengeTask } from "@/types";

const styles = stylex.create({
  section: {
    width: "100%",
    borderRadius: "0.75rem",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "oklch(92% 0.004 286.32)",
    backgroundColor: "#fff",
    padding: "1rem",
    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  },
  list: { display: "flex", flexDirection: "column", gap: "0.75rem" },
  task: {
    display: "grid",
    gridTemplateColumns: "auto 1fr auto auto 96px",
    alignItems: "center",
    gap: "0.75rem",
    borderRadius: "0.5rem",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "oklch(92% 0.004 286.32)",
    padding: "0.75rem",
    backgroundColor: "#fff",
  },
  achieved: { backgroundColor: "oklch(97.9% 0.021 166.113)" },
  checkbox: {
    height: "1.25rem",
    width: "1.25rem",
    cursor: "pointer",
    borderRadius: "0.25rem",
    borderColor: "oklch(87.1% 0.006 286.286)",
    color: "oklch(59.6% 0.145 163.225)",
    outlineStyle: { default: null, ":focus-visible": "none" },
    boxShadow: { default: null, ":focus-visible": "0 0 0 2px oklch(59.6% 0.145 163.225)" },
  },
  child: { paddingLeft: "1.25rem" },
  title: { fontSize: "1rem", lineHeight: "1.5rem", fontWeight: 600, color: "oklch(21% 0.006 285.885)" },
  description: { fontSize: "0.875rem", lineHeight: "1.25rem", color: "oklch(44.2% 0.017 285.786)" },
  popupContainer: { position: "relative", display: "flex", alignItems: "center" },
  infoButton: {
    borderRadius: "0.25rem",
    padding: "0.25rem",
    color: { default: "oklch(55.2% 0.016 285.938)", ":hover": { "@media (hover: hover)": "oklch(37% 0.013 285.805)" } },
    outlineStyle: { default: null, ":focus-visible": "none" },
    boxShadow: { default: null, ":focus-visible": "0 0 0 2px oklch(54.6% 0.245 262.881)" },
  },
  popup: {
    position: "absolute",
    left: "1.5rem",
    top: 0,
    zIndex: 10,
    minWidth: "12rem",
    borderRadius: "0.5rem",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "oklch(92% 0.004 286.32)",
    backgroundColor: "#fff",
    padding: "0.75rem",
    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  },
  popupList: { display: "flex", flexDirection: "column", gap: "0.25rem" },
  popupItem: { display: "flex", alignItems: "center", gap: "0.5rem" },
  checkContainer: { display: "flex", height: "1rem", width: "1rem", flexShrink: 0, alignItems: "center", justifyContent: "center" },
  checkIcon: { color: "oklch(59.6% 0.145 163.225)" },
  childTitle: { flex: 1, fontSize: "0.875rem", lineHeight: "1.25rem", color: "oklch(37% 0.013 285.805)" },
  childStatus: { fontSize: "0.75rem", lineHeight: "1rem", color: "oklch(37% 0.013 285.805)" },
  childAchieved: { color: "oklch(70.5% 0.015 286.067)" },
  rewards: { display: "flex", justifyContent: "center", gap: "0.25rem" },
  reward: { position: "relative" },
  amount: {
    position: "absolute",
    bottom: 0,
    right: 0,
    borderRadius: "0.25rem",
    backgroundColor: "rgb(0 0 0 / 0.6)",
    paddingInline: "0.125rem",
    fontSize: "10px",
    fontWeight: 700,
    lineHeight: 1.25,
    color: "#fff",
  },
  progress: { fontSize: "0.875rem", lineHeight: "1.25rem", fontWeight: 500, color: "oklch(37% 0.013 285.805)" },
});

interface ChallengeTaskListProps {
  tasks: ChallengeTask[];
  achievedTaskIds: Set<string>;
  checkedTaskIds: string[];
  onToggleTask: (task: ChallengeTask) => void;
}

export function ChallengeTaskList({
  tasks,
  achievedTaskIds,
  checkedTaskIds,
  onToggleTask,
}: ChallengeTaskListProps) {
  const t = useTranslations();
  const resolveText = (value: string) => {
    if (!value) return "";
    if (value.startsWith("raw:")) return value.slice(4);
    return t(value);
  };
  const [openPopupTaskId, setOpenPopupTaskId] = useState<string | null>(null);

  const taskById = useMemo(() => {
    const map = new Map<string, ChallengeTask>();
    for (const task of tasks) map.set(task.id, task);
    return map;
  }, [tasks]);

  const sortedTasks = useMemo(
    () => [...tasks].sort((a, b) => {
      const aAchieved = achievedTaskIds.has(a.id) ? 1 : 0;
      const bAchieved = achievedTaskIds.has(b.id) ? 1 : 0;
      return aAchieved - bAchieved;
    }),
    [tasks, achievedTaskIds],
  );

  return (
    <section {...stylex.props(styles.section)} aria-label={t("tasks.section")}>
      <ul {...stylex.props(styles.list)}>
        {sortedTasks.map((task) => {
          const achieved = achievedTaskIds.has(task.id);
          const manuallyChecked = checkedTaskIds.includes(task.id);
          const isDerived = task.status === "derived";
          const isPopupOpen = openPopupTaskId === task.id;
          const titleText = resolveText(task.titleKey);
          const descriptionText = resolveText(task.descriptionKey);

          return (
            <li
              key={task.id}
              {...stylex.props(styles.task, achieved && styles.achieved)}
            >
              <input
                type="checkbox"
                {...stylex.props(styles.checkbox)}
                checked={achieved}
                onChange={() => onToggleTask(task)}
                aria-label={titleText}
                disabled={isDerived}
              />

              <div {...stylex.props(task.isChild && styles.child)}>
                <p {...stylex.props(styles.title)}>{titleText}</p>
                {descriptionText && <p {...stylex.props(styles.description)}>{descriptionText}</p>}
              </div>

              <div {...stylex.props(styles.popupContainer)}>
                {isDerived && (
                  <>
                    <button
                      type="button"
                      aria-label={t("tasks.childList.open")}
                      onClick={() => setOpenPopupTaskId(isPopupOpen ? null : task.id)}
                      {...stylex.props(styles.infoButton)}
                    >
                      <Info size={18} />
                    </button>
                    {isPopupOpen && (
                      <div
                        role="dialog"
                        {...stylex.props(styles.popup)}
                      >
                        <ul {...stylex.props(styles.popupList)}>
                          {(task.childIds ?? []).map((childId) => {
                            const child = taskById.get(childId);
                            const childAchieved = achievedTaskIds.has(childId);
                            return (
                              <li
                                key={childId}
                                {...stylex.props(styles.popupItem)}
                                aria-label={child ? `${resolveText(child.titleKey)}${childAchieved ? ` ${t("tasks.childList.completed")}` : ""}` : childId}
                              >
                                <span {...stylex.props(styles.checkContainer)}>
                                  {childAchieved && <Check size={14} {...stylex.props(styles.checkIcon)} />}
                                </span>
                                <span {...stylex.props(styles.childTitle, childAchieved && styles.childAchieved)}>
                                  {child ? resolveText(child.titleKey) : childId}
                                </span>
                                <span {...stylex.props(styles.childStatus, childAchieved && styles.childAchieved)}>{t("tasks.childList.completed")}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div {...stylex.props(styles.rewards)}>
                {task.rewards?.map((reward) => (
                  <div key={reward.altKey} {...stylex.props(styles.reward)}>
                    <Image src={reward.image} alt={resolveText(reward.altKey)} width={56} height={56} />
                    {reward.amount !== undefined && (
                      <span {...stylex.props(styles.amount)}>
                        {reward.amount.toLocaleString()}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <p {...stylex.props(styles.progress)}>
                {isDerived
                  ? `${task.childIds?.filter((id) => achievedTaskIds.has(id)).length ?? 0}/${task.childIds?.length ?? 0}`
                  : manuallyChecked
                    ? t("progress.done")
                    : `0/${task.progressMax ?? 1}`}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
