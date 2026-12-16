import { describe, expect, test } from "bun:test";
import { compareVersions } from "../src/update";

describe("compareVersions pre-release", () => {
  test("equal pre-release tags on equivalent cores are equal", () => {
    expect(compareVersions("1.0-beta1", "1.0.0-beta1")).toBe(0);
    expect(compareVersions("1.0.0-beta1", "1.0-beta1")).toBe(0);
  });

  test("numeric suffixes compare numerically", () => {
    expect(compareVersions("0.2.0-beta2", "0.2.0-beta10")).toBe(-1);
    expect(compareVersions("0.2.0-beta10", "0.2.0-beta2")).toBe(1);
  });

  test("dotted identifiers compare numerically", () => {
    expect(compareVersions("0.2.0-alpha.2", "0.2.0-alpha.10")).toBe(-1);
    expect(compareVersions("0.2.0-alpha.10", "0.2.0-alpha.2")).toBe(1);
  });

  test("different tags compare by name", () => {
    expect(compareVersions("0.2.0-beta1", "0.2.0-rc1")).toBe(-1);
    expect(compareVersions("0.2.0-rc1", "0.2.0-beta1")).toBe(1);
  });

  test("pre-release sorts below its release", () => {
    expect(compareVersions("0.2.0-beta9", "0.2.0")).toBe(-1);
    expect(compareVersions("0.2.0", "0.2.0-beta9")).toBe(1);
  });
});
