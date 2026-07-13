import { describe, expect, it } from "vitest";
import { replyTo } from "./conversation";
import { clamp, decayStats, newState, period } from "./game";

describe("game logic", () => {
  it("keeps stats in range", () => {
    expect(clamp(120)).toBe(100);
    expect(clamp(-2)).toBe(0);
  });
  it("decays gently", () => {
    const stats = decayStats({hunger:80,thirst:80,mood:70,friendship:20}, Date.now()-100*3600000);
    expect(stats.hunger).toBeGreaterThanOrEqual(45);
    expect(stats.thirst).toBeGreaterThanOrEqual(38);
    expect(stats.mood).toBe(70);
  });
  it("detects keywords", () => expect(replyTo("おはよう！", [], "もち").topic).toBe("greeting"));
  it("never repeats the immediately previous reply", () => {
    const a = "おはよう！きょうも いっしょだね♪";
    const b = "おはよう〜！よく眠れた？";
    expect(replyTo("おはよう", [a,b,b], "もち").text).not.toBe(b);
  });
  it("has six foods", () => expect(newState().foods).toHaveLength(6));
  it("splits periods", () => {
    expect(period(7)).toBe("朝");
    expect(period(17)).toBe("夕方");
    expect(period(2)).toBe("深夜");
  });
});
