export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
}

export const mockCategories: Category[] = [
  { id: "c1", name: "Electronics", icon: "Cpu", slug: "electronics" },
  { id: "c2", name: "Fashion", icon: "Shirt", slug: "fashion" },
  { id: "c3", name: "Home & Living", icon: "Home", slug: "home-living" },
  { id: "c4", name: "Sports", icon: "Dumbbell", slug: "sports" },
  { id: "c5", name: "Beauty", icon: "Sparkles", slug: "beauty" },
  { id: "c6", name: "Gaming", icon: "Gamepad2", slug: "gaming" },
  { id: "c7", name: "Automotive", icon: "Car", slug: "automotive" },
  { id: "c8", name: "Toys", icon: "ToyBrick", slug: "toys" },
];
