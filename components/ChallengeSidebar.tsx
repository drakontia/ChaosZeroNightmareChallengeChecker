"use client";

import { useTranslations } from "next-intl";
import * as stylex from "@stylexjs/stylex";
import { ChallengeCategory, ChallengeTab, TabCompletion } from "@/types";
import { ProgressRate } from "@/components/ui";

const styles = stylex.create({
  sidebar: {
    width: { default: "100%", "@media (min-width: 48rem)": "20rem" },
    borderRadius: "0.75rem",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "oklch(92% 0.004 286.32)",
    backgroundColor: "#fff",
    padding: "0.75rem",
    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  tab: {
    display: "flex",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: "0.5rem",
    paddingInline: "0.75rem",
    paddingBlock: "0.5rem",
    textAlign: "left",
    transitionProperty: "color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter",
    transitionDuration: "150ms",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    outlineStyle: { default: null, ":focus-visible": "none" },
    boxShadow: { default: null, ":focus-visible": "0 0 0 2px oklch(54.6% 0.245 262.881)" },
  },
  active: {
    backgroundColor: "oklch(21% 0.006 285.885)",
    color: "#fff",
  },
  inactive: {
    backgroundColor: {
      default: "oklch(98.5% 0 0)",
      ":hover": { "@media (hover: hover)": "oklch(96.7% 0.001 286.375)" },
    },
    color: "oklch(21% 0.006 285.885)",
  },
  label: {
    fontSize: "0.875rem",
    lineHeight: "1.25rem",
    fontWeight: 500,
  },
});

interface ChallengeSidebarProps {
  activeTab: ChallengeCategory;
  tabs: ChallengeTab[];
  completionByTab: Record<ChallengeCategory, TabCompletion>;
  onTabChange: (tab: ChallengeCategory) => void;
}

export function ChallengeSidebar({
  activeTab,
  tabs,
  completionByTab,
  onTabChange,
}: ChallengeSidebarProps) {
  const t = useTranslations();

  return (
    <aside {...stylex.props(styles.sidebar)}>
      <ul {...stylex.props(styles.list)} role="tablist" aria-label={t("tabs.ariaLabel")}>
        {tabs.map((tab) => {
          const completion = completionByTab[tab.id];
          const isActive = tab.id === activeTab;

          return (
            <li key={tab.id}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                {...stylex.props(styles.tab, isActive ? styles.active : styles.inactive)}
              >
                <span {...stylex.props(styles.label)}>{t(tab.labelKey)}</span>
                <ProgressRate {...completion} />
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
