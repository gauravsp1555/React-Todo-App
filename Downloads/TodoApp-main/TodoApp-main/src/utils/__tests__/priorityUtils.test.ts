import { describe, expect, it } from "vitest";
import { getPriorityColor, getPriorityLabel } from "../priorityUtils";

describe("priority helpers", () => {
  it("returns readable labels for supported priorities", () => {
    expect(getPriorityLabel("high")).toBe("High");
    expect(getPriorityLabel("medium")).toBe("Medium");
    expect(getPriorityLabel("low")).toBe("Low");
    expect(getPriorityLabel(undefined)).toBe("Medium");
  });

  it("returns the correct color for each priority", () => {
    expect(getPriorityColor("high")).toBe("#ff5c5c");
    expect(getPriorityColor("medium")).toBe("#ffb347");
    expect(getPriorityColor("low")).toBe("#3ecf8e");
    expect(getPriorityColor(undefined)).toBe("#ffb347");
  });
});
