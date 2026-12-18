import { expect, test, type Page } from "@playwright/test";

async function switchToSeason3(page: Page) {
  await page.getByRole("combobox", { name: "シーズンを選択" }).selectOption({
    label: "シーズン3「銀河に響く歌声」",
  });
}

test("season 5 is selected by default and its challenges are visible", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("combobox", { name: "シーズンを選択" })).toHaveValue("season-5");
  await expect(
    page.getByRole("checkbox", { name: "【雪に交わした約束】今週の達成スコア2000達成" }),
  ).toBeVisible();
});

test("page uses StyleX while preserving the task list layout and controls", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/");

  const task = page.getByRole("checkbox", { name: "【雪に交わした約束】今週の達成スコア2000達成" });
  const taskRow = task.locator("..");
  await expect(page.locator("html")).not.toHaveClass(/(?:^|\s)h-full(?:\s|$)/);
  await expect(page.locator("main")).not.toHaveClass(/(?:^|\s)max-w-6xl(?:\s|$)/);
  await expect(taskRow).not.toHaveClass(/(?:^|\s)grid-cols-/);
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(248, 250, 252)");
  await expect(taskRow).toHaveCSS("display", "grid");
  await expect(task).toHaveCSS("width", "20px");
  await expect(page.getByRole("combobox", { name: "シーズンを選択" })).toHaveCSS("font-size", "30px");
  await expect(page.locator("footer")).toHaveCSS("display", "flex");

  const before = await taskRow.evaluate((element) => getComputedStyle(element).backgroundColor);
  await task.check();
  await expect.poll(() => taskRow.evaluate((element) => getComputedStyle(element).backgroundColor)).not.toBe(before);
});

test("child task indentation and popup completion styling are preserved", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: /任務記録/ }).click();

  const child = page.getByRole("checkbox", { name: "【雪に交わした約束】シーズンカードコレクター" });
  await expect(child.locator("+ div")).toHaveCSS("padding-left", "20px");
  await child.check();
  await page.getByRole("button", { name: "子課題を表示" }).first().click();

  const dialog = page.getByRole("dialog");
  const completed = dialog.locator("li").filter({ hasText: "シーズンカードコレクター" });
  const incomplete = dialog.locator("li").filter({ hasText: "シーズン装備コレクター" });
  const completedColor = await completed.locator("span").nth(1).evaluate((element) => getComputedStyle(element).color);
  const incompleteColor = await incomplete.locator("span").nth(1).evaluate((element) => getComputedStyle(element).color);
  expect(completedColor).not.toBe(incompleteColor);
  await expect(completed.locator("span").nth(2)).toHaveCSS("color", completedColor);
  await expect(incomplete.locator("span").nth(2)).toHaveCSS("color", incompleteColor);
});

test("clicking a sidebar tab switches the active tab and updates task list", async ({ page }) => {
  await page.goto("/");
  await switchToSeason3(page);

  // Initially weekly-score tab is active - its tasks should be visible
  const weeklyTab = page.getByRole("tab", { name: /今週の達成スコア/ });
  await expect(weeklyTab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("checkbox", { name: "【銀河に響く歌声】今週の達成スコア2000達成" })).toBeVisible();

  // Click "任務記録" (mission-log) tab
  const missionTab = page.getByRole("tab", { name: /任務記録/ });
  await missionTab.click();

  // mission-log should now be active and show its tasks
  await expect(missionTab).toHaveAttribute("aria-selected", "true");
  await expect(weeklyTab).toHaveAttribute("aria-selected", "false");
  await expect(page.getByText("エディニティ号の市長")).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "【銀河に響く歌声】今週の達成スコア2000達成" })).not.toBeVisible();
});

test("sidebar styles preserve responsive layout and selected state with StyleX", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/");

  const sidebar = page.locator("aside");
  const weeklyTab = page.getByRole("tab", { name: /今週の達成スコア/ });
  const missionTab = page.getByRole("tab", { name: /任務記録/ });
  const colorToPixel = (color: string) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d")!;
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    return Array.from(context.getImageData(0, 0, 1, 1).data);
  };
  const backgroundPixel = async (tab: typeof weeklyTab) =>
    page.evaluate(colorToPixel, await tab.evaluate((element) => getComputedStyle(element).backgroundColor));

  await expect(weeklyTab).not.toHaveClass(/(?:^|\s)bg-zinc-900(?:\s|$)/);
  await expect(sidebar.locator("..")).toHaveCSS("flex-direction", "row");
  expect(await sidebar.evaluate((element) => element.getBoundingClientRect().width)).toBeLessThan(320);
  const activeBackground = await weeklyTab.evaluate((element) => getComputedStyle(element).backgroundColor);
  const inactiveBackground = await missionTab.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(await backgroundPixel(weeklyTab)).toEqual(await page.evaluate(colorToPixel, "oklch(21% 0.006 285.885)"));
  expect(await backgroundPixel(missionTab)).toEqual(await page.evaluate(colorToPixel, "oklch(98.5% 0 0)"));

  await missionTab.hover();
  const hoverPixel = await page.evaluate(colorToPixel, "oklch(96.7% 0.001 286.375)");
  await expect.poll(() => backgroundPixel(missionTab)).toEqual(hoverPixel);
  await missionTab.click();
  await expect(missionTab).toHaveCSS("background-color", activeBackground);
  await expect(weeklyTab).toHaveCSS("background-color", inactiveBackground);

  await weeklyTab.focus();
  await page.keyboard.press("Tab");
  await expect(missionTab).toBeFocused();
  await expect(missionTab).toHaveCSS("box-shadow", /2px/);

  await page.setViewportSize({ width: 375, height: 900 });
  await expect(sidebar.locator("..")).toHaveCSS("flex-direction", "column");
  await expect(sidebar).toHaveCSS("width", "343px");
});

test("challenge checkbox can be toggled and persisted", async ({ page }) => {
  await page.goto("/");
  await switchToSeason3(page);

  await expect(page.getByRole("heading", { name: "カオスゼロナイトメア挑戦課題チェッカー" })).toBeVisible();

  const weeklyTask = page.getByRole("checkbox", { name: "【銀河に響く歌声】今週の達成スコア2000達成" });
  await weeklyTask.check();

  // After sorting, the checked task moves to the bottom of the list.
  // Use checked:true filter to locate it regardless of its new position.
  const checkedTask = page.getByRole("checkbox", { name: "【銀河に響く歌声】今週の達成スコア", checked: true });
  await expect(checkedTask).toBeChecked();

  await page.reload();
  await switchToSeason3(page);
  await expect(checkedTask).toBeChecked();
});

test("checking a task checkbox increases the tab progress rate", async ({ page }) => {
  await page.goto("/");
  await switchToSeason3(page);

  const weeklyTab = page.getByRole("tab", { name: /今週の達成スコア/ });
  await expect(weeklyTab).toContainText("0/5 (0%)");

  const weeklyTask = page.getByRole("checkbox", { name: "【銀河に響く歌声】今週の達成スコア2000達成" });
  await weeklyTask.check();

  await expect(weeklyTab).toContainText("1/5 (20%)");
});
