"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import * as stylex from "@stylexjs/stylex";
import { ChallengeHeader } from "@/components/ChallengeHeader";
import { ChallengeSidebar } from "@/components/ChallengeSidebar";
import { ChallengeTaskList } from "@/components/ChallengeTaskList";
import { Footer } from "@/components/Footer";
import { challengeTabs, defaultSeasonId, getTabCompletion, seasons } from "@/lib";
import { useChallengeProgress } from "@/hooks";
import { ChallengeCategory } from "@/types";

const styles = stylex.create({
  main: {
    marginInline: "auto",
    display: "flex",
    width: "100%",
    maxWidth: "72rem",
    flexDirection: "column",
    gap: "2rem",
    paddingInline: { default: "1rem", "@media (min-width: 48rem)": "2rem" },
    paddingBlock: "2rem",
  },
  section: { display: "flex", flexDirection: "column", gap: "1.5rem" },
  select: {
    cursor: "pointer",
    borderRadius: "0.5rem",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: {
      default: "oklch(92% 0.004 286.32)",
      ":hover": { "@media (hover: hover)": "oklch(70.5% 0.015 286.067)" },
    },
    backgroundColor: "#fff",
    paddingInline: "0.75rem",
    paddingBlock: "0.5rem",
    fontSize: "1.875rem",
    lineHeight: "2.25rem",
    fontWeight: 700,
    letterSpacing: "-0.025em",
    color: "oklch(21% 0.006 285.885)",
    boxShadow: {
      default: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
      ":focus-visible": "0 0 0 2px oklch(54.6% 0.245 262.881)",
    },
    outlineStyle: { default: null, ":focus-visible": "none" },
    transition: "color 150ms cubic-bezier(0.4, 0, 0.2, 1), background-color 150ms cubic-bezier(0.4, 0, 0.2, 1), border-color 150ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1)",
    alignSelf: "flex-start",
  },
  content: {
    display: "flex",
    flexDirection: { default: "column", "@media (min-width: 48rem)": "row" },
    alignItems: { default: null, "@media (min-width: 48rem)": "flex-start" },
    gap: "1rem",
  },
});

export function ChallengeCheckerPage() {
  const t = useTranslations();
  const [seasonId, setSeasonId] = useState(defaultSeasonId);
  const [activeTab, setActiveTab] = useState<ChallengeCategory>("weekly-score");

  const season = seasons.find((value) => value.id === seasonId) ?? seasons[0];
  const seasonTasks = useMemo(
    () => season.categories.flatMap((category) => category.tasks),
    [season.categories],
  );
  const weeklyScoreTaskIds = useMemo(
    () => season.categories.find((c) => c.id === "weekly-score")?.tasks.map((t) => t.id) ?? [],
    [season.categories],
  );
  const { achievedTaskIds, checkedTaskIds, toggleTask } = useChallengeProgress(
    seasonTasks,
    weeklyScoreTaskIds,
    season.id,
  );

  const completionByTab = useMemo(
    () =>
      challengeTabs.reduce(
        (acc, tab) => {
          acc[tab.id] = getTabCompletion(season.categories, achievedTaskIds, tab.id);
          return acc;
        },
        {
          "weekly-score": { completed: 0, total: 0, rate: 0 },
          "mission-log": { completed: 0, total: 0, rate: 0 },
          "chaos-analysis": { completed: 0, total: 0, rate: 0 },
          "battle-report": { completed: 0, total: 0, rate: 0 },
          annihilation: { completed: 0, total: 0, rate: 0 },
        },
      ),
    [achievedTaskIds, season.categories],
  );

  const currentTasks = useMemo(
    () => season.categories.find((category) => category.id === activeTab)?.tasks ?? [],
    [activeTab, season.categories],
  );

  return (
    <main {...stylex.props(styles.main)}>
      <ChallengeHeader />

      <section {...stylex.props(styles.section)}>
        <select
          value={seasonId}
          onChange={(e) => setSeasonId(e.target.value)}
          aria-label={t("season.selectorLabel")}
          {...stylex.props(styles.select)}
        >
          {seasons.map((s) => (
            <option key={s.id} value={s.id}>
              {t(s.nameKey)}
            </option>
          ))}
        </select>

        <div {...stylex.props(styles.content)}>
          <ChallengeSidebar
            activeTab={activeTab}
            tabs={challengeTabs}
            completionByTab={completionByTab}
            onTabChange={setActiveTab}
          />

          <ChallengeTaskList
            tasks={currentTasks}
            achievedTaskIds={achievedTaskIds}
            checkedTaskIds={checkedTaskIds}
            onToggleTask={toggleTask}
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
