import { vi } from "vitest";

vi.mock("@stylexjs/stylex", () => ({
  create: (styles: object) => styles,
  props: (...styles: (Record<string, unknown> | false | null | undefined)[]) => ({
    style: Object.fromEntries(
      styles.filter((style) => !!style).flatMap((style) =>
        Object.entries(style).filter(([, value]) => typeof value === "string" || typeof value === "number"),
      ),
    ),
  }),
}));
