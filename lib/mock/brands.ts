export interface Brand {
  id: string;
  name: string;
  logoUrl: string;
}

export const mockBrands: Brand[] = [
  { id: "b1", name: "Apple", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { id: "b2", name: "Nike", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
  { id: "b3", name: "Samsung", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" },
  { id: "b4", name: "Sony", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Sony_logo.svg" },
  { id: "b5", name: "Adidas", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
  { id: "b6", name: "Puma", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/88/Puma_Logo.svg" },
  { id: "b7", name: "Lego", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/24/LEGO_logo.svg" },
  { id: "b8", name: "Dyson", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Dyson_logo.svg" },
];
