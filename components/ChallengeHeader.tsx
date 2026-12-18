import Link from "next/link";
import { useTranslations } from "next-intl";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  header: {
    display: "flex",
    flexDirection: { default: "column", "@media (min-width: 48rem)": "row" },
    gap: "1rem",
    alignItems: { default: null, "@media (min-width: 48rem)": "flex-start" },
    justifyContent: { default: null, "@media (min-width: 48rem)": "space-between" },
    borderBottomWidth: "1px",
    borderBottomStyle: "solid",
    borderBottomColor: "oklch(92% 0.004 286.32)",
    paddingBottom: "1.5rem",
  },
  introduction: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  title: { fontSize: "1.5rem", lineHeight: "2rem", fontWeight: 700, color: "oklch(21% 0.006 285.885)" },
  description: { maxWidth: "42rem", fontSize: "0.875rem", lineHeight: "1.5rem", color: "oklch(44.2% 0.017 285.786)" },
  links: { display: "flex", alignItems: "center", gap: "1rem", alignSelf: "flex-start" },
  link: {
    display: "inline-flex",
    alignItems: "center",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "oklch(87.1% 0.006 286.286)",
    color: "oklch(37% 0.013 285.805)",
    backgroundColor: { default: null, ":hover": { "@media (hover: hover)": "oklch(96.7% 0.001 286.375)" } },
    outlineStyle: { default: null, ":focus-visible": "none" },
    boxShadow: { default: null, ":focus-visible": "0 0 0 2px oklch(44.2% 0.017 285.786)" },
    transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
  deckLink: {
    height: "2rem",
    gap: "0.375rem",
    borderRadius: "0.375rem",
    paddingInline: "0.75rem",
    fontSize: "0.75rem",
    lineHeight: "1rem",
    fontWeight: 500,
  },
  socialLink: { height: "2.5rem", width: "2.5rem", justifyContent: "center", borderRadius: "9999px" },
  deckIcon: { height: "1rem", width: "1rem", flexShrink: 0 },
  socialIcon: { height: "1.25rem", width: "1.25rem" },
});

export function ChallengeHeader() {
  const t = useTranslations();

  return (
    <header {...stylex.props(styles.header)}>
      <div {...stylex.props(styles.introduction)}>
        <h1 {...stylex.props(styles.title)}>{t("site.title")}</h1>
        <p {...stylex.props(styles.description)}>{t("site.description")}</p>
      </div>

      <div {...stylex.props(styles.links)}>
        <Link
          href="https://czn-deck-builder.drakontia.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("site.deckBuilder")}
          {...stylex.props(styles.link, styles.deckLink)}
        >
          <svg viewBox="0 0 24 24" {...stylex.props(styles.deckIcon)} aria-hidden fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
          {t("site.deckBuilder")}
        </Link>
        <iframe
          src="https://github.com/sponsors/drakontia/button"
          title="Sponsor drakontia"
          height="32"
          width="114"
          style={{ border: 0, borderRadius: "6px" }}
        />
        <Link
          href="https://x.com/MhdenOfRamuh"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("site.xLink")}
          {...stylex.props(styles.link, styles.socialLink)}
        >
          <svg viewBox="0 0 24 24" {...stylex.props(styles.socialIcon)} aria-hidden>
            <path
              fill="currentColor"
              d="M18.901 1.153h3.68l-8.04 9.19 9.458 12.504h-7.406l-5.8-7.584-6.633 7.584H.478l8.597-9.825L0 1.153h7.594l5.243 6.932z"
            />
          </svg>
        </Link>
      </div>
    </header>
  );
}
