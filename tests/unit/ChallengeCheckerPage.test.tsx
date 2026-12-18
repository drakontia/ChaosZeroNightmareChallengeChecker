import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test, vi } from "vitest";
import { ChallengeCheckerPage } from "@/components/ChallengeCheckerPage";
import { defaultSeasonId, seasons } from "@/lib";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <span role="img" aria-label={alt} />,
}));

afterEach(cleanup);

describe("ChallengeCheckerPage", () => {
  test("selects a season and displays the active category's tasks", async () => {
    const user = userEvent.setup();
    const { container } = render(<ChallengeCheckerPage />);
    const seasonSelect = screen.getByRole("combobox", {
      name: "season.selectorLabel",
    });

    expect((seasonSelect as HTMLSelectElement).value).toBe(defaultSeasonId);
    expect(container.querySelector("main")).toBeTruthy();

    const missionLogTab = screen.getByRole("tab", {
      name: /tabs\.missionLog/,
    });
    await user.click(missionLogTab);

    const initialSeason = seasons.find(({ id }) => id === defaultSeasonId)!;
    const initialMissionTask =
      initialSeason.categories.find(({ id }) => id === "mission-log")!.tasks[0];
    expect(screen.getByText(initialMissionTask.titleKey)).toBeTruthy();

    const nextSeason = seasons.find(({ id }) => id !== defaultSeasonId)!;
    await user.selectOptions(seasonSelect, nextSeason.id);

    expect((seasonSelect as HTMLSelectElement).value).toBe(nextSeason.id);
    const nextMissionTask =
      nextSeason.categories.find(({ id }) => id === "mission-log")!.tasks[0];
    expect(screen.getByText(nextMissionTask.titleKey)).toBeTruthy();
  });
});
