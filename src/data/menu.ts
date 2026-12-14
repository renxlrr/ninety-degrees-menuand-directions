export const menuCategories = ["All", "Espresso & Hot", "Iced Drinks", "Signatures"] as const;

export type MenuCategory = Exclude<(typeof menuCategories)[number], "All">;
export type MenuFilter = (typeof menuCategories)[number];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
}

export const menuItems: MenuItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    description: "A short, bold shot with a rich crema and a clean, lasting finish.",
    category: "Espresso & Hot",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Double espresso, steamed milk and a soft, generous cap of foam.",
    category: "Espresso & Hot",
  },
  {
    id: "cafe-latte",
    name: "Café Latte",
    description: "Smooth espresso and silky milk, balanced for an easy everyday cup.",
    category: "Espresso & Hot",
  },
  {
    id: "turkish-coffee",
    name: "Turkish Coffee",
    description: "Slow-brewed, full-bodied and served the traditional way.",
    category: "Espresso & Hot",
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    description: "Espresso, cold water and plenty of ice—clean, crisp and refreshing.",
    category: "Iced Drinks",
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    description: "Cold milk and espresso poured over ice. Simple, smooth and easygoing.",
    category: "Iced Drinks",
  },
  {
    id: "iced-mocha",
    name: "Iced Mocha",
    description: "Rich chocolate, espresso and cold milk with a creamy finish.",
    category: "Iced Drinks",
  },
  {
    id: "ninety-signature",
    name: "90° Signature",
    description: "Our house coffee creation, finished your way. Ask us what’s brewing.",
    category: "Signatures",
  },
  {
    id: "caramel-cloud",
    name: "Caramel Cloud",
    description: "Iced coffee and caramel under a soft cream top for an easy sweet treat.",
    category: "Signatures",
  },
  {
    id: "spanish-iced-latte",
    name: "Spanish Iced Latte",
    description: "A creamy, gently sweet iced latte with bold espresso at its heart.",
    category: "Signatures",
  },
];

export function filterMenuItems(filter: MenuFilter): MenuItem[] {
  if (filter === "All") return menuItems;
  return menuItems.filter((item) => item.category === filter);
}
