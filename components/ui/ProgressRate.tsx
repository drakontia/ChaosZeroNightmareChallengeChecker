import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  rate: {
    display: "inline-flex",
    minWidth: "6rem",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "9999px",
    backgroundColor: "oklch(93.2% 0.032 255.585)",
    paddingInline: "0.75rem",
    paddingBlock: "0.25rem",
    fontSize: "0.75rem",
    lineHeight: "1rem",
    fontWeight: 600,
    color: "oklch(37.9% 0.146 265.522)",
  },
});

interface ProgressRateProps {
  completed: number;
  total: number;
  rate: number;
}

export function ProgressRate({ completed, total, rate }: ProgressRateProps) {
  return (
    <span {...stylex.props(styles.rate)}>
      {completed}/{total} ({rate}%)
    </span>
  );
}
