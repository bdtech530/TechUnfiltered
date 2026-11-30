import { describe, expect, it } from "vitest";
import { EVENT } from "@/lib/event";

describe("Flyer event details", () => {
  it("uses Thursday, 3 December 2026", () => {
    expect(EVENT.date).toBe("2026-12-03");
    expect(new Date(`${EVENT.date}T12:00:00Z`).getUTCDay()).toBe(4);
  });

  it("starts at 10:00 AM", () => {
    expect(EVENT.startTime).toBe("10:00");
    expect(EVENT.timeLabel).toBe("10:00 AM");
  });
});