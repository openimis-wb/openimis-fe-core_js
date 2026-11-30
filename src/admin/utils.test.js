import { describe, expect, it } from "vitest";

import { userLocationLevels } from "./utils";

describe("userLocationLevels", () => {
  it("puts the region first and the district second in the full tree", () => {
    expect(userLocationLevels(["R", "D", "W", "V"])).toEqual({ regionLevel: 0, districtLevel: 1 });
  });

  it("has no region level, and the district at the top, in a tree that starts at the district", () => {
    expect(userLocationLevels(["D", "W", "V"])).toEqual({ regionLevel: null, districtLevel: 0 });
  });

  it("uses the full tree when the configuration holds no list", () => {
    expect(userLocationLevels(undefined)).toEqual({ regionLevel: 0, districtLevel: 1 });
    expect(userLocationLevels([])).toEqual({ regionLevel: 0, districtLevel: 1 });
  });
});
