import { describe, expect, it } from "vitest";

import { filterMenuItems, menuItems } from "@/data/menu";

describe("café menu", () => {
  it("shows every drink when All is selected", () => {
    expect(filterMenuItems("All")).toHaveLength(menuItems.length);
  });

  it("shows only iced drinks when the iced filter is selected", () => {
    const drinks = filterMenuItems("Iced Drinks");

    expect(drinks).toHaveLength(3);
    expect(drinks.every((drink) => drink.category === "Iced Drinks")).toBe(true);
  });

  it("keeps prices off every menu item", () => {
    expect(menuItems.every((drink) => !("price" in drink))).toBe(true);
  });
});
