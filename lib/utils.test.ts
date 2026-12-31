import { describe, expect, it } from "bun:test";
import { computeStreak } from "./utils";

describe("computeStreak", () => {
  it("returns zero for empty history", () => {
    expect(computeStreak([], "2026-12-31T12:00:00")).toBe(0);
  });

  it("keeps a streak ending yesterday while today is pending", () => {
    expect(computeStreak(["2026-12-29", "2026-12-30"], "2026-12-31T12:00:00")).toBe(2);
  });

  it("resets after a fully missed day", () => {
    expect(computeStreak(["2026-12-28", "2026-12-29"], "2026-12-31T12:00:00")).toBe(0);
  });

  it("handles midnight rollover", () => {
    const dates = ["2026-12-30"];
    expect(computeStreak(dates, "2026-12-31T23:59:00")).toBe(1);
    expect(computeStreak(dates, "2027-01-01T00:01:00")).toBe(0);
  });

  it("counts duplicate dates only once", () => {
    expect(
      computeStreak(["2026-12-30", "2026-12-30", "2026-12-31", "2026-12-31"], "2026-12-31T12:00:00"),
    ).toBe(2);
  });
});
