export interface ProductVariant {
  id: string;
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  variants: ProductVariant[];
  badge?: string;
  stock: number;
  categoryId: string;
  description: string;
}

export const mockProducts: Product[] = [
  // c1: Electronics
  {
    id: "p1", name: "Quantum X Pro Smartphone", price: 999.99, rating: 4.8, reviewCount: 1245,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592899677974-c46409511558?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [{ id: "v1", name: "Color", value: "Cosmic Black" }], categoryId: "c1", stock: 50, description: "Next gen mobile tech."
  },
  {
    id: "p2", name: "Aero Noise-Canceling Headphones", price: 349.00, rating: 4.9, reviewCount: 382,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c1", stock: 120, description: "Immersive sound."
  },
  // c2: Fashion
  {
    id: "p3", name: "Minimalist Urban Jacket", price: 129.00, rating: 4.5, reviewCount: 230,
    images: [
      "https://images.unsplash.com/photo-1551028719-01c1eb5e9ab6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [{ id: "v2", name: "Size", value: "M" }], categoryId: "c2", stock: 200, description: "Blend of utility and style."
  },
  {
    id: "p4", name: "Classic Aviator Sunglasses", price: 89.99, rating: 4.8, reviewCount: 440,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572635196237-14b3f281501f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c2", stock: 150, description: "Timeless design."
  },
  // c3: Home & Living
  {
    id: "p5", name: "Ergo-Comfort Office Chair", price: 499.00, rating: 4.7, reviewCount: 88,
    images: [
      "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c3", stock: 25, description: "All-day support."
  },
  {
    id: "p6", name: "Smart Ambient Light", price: 79.99, rating: 4.6, reviewCount: 310,
    images: [
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c3", stock: 300, description: "16 million colors."
  },
  // c4: Sports
  {
    id: "p7", name: "Pro Yoga Mat", price: 45.00, rating: 4.8, reviewCount: 150,
    images: [
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c4", stock: 100, description: "Eco-friendly non-slip mat."
  },
  {
    id: "p8", name: "Adjustable Dumbbell Set", price: 199.00, rating: 4.9, reviewCount: 520,
    images: [
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1638202371551-3142279b9215?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c4", stock: 40, description: "Space-saving fitness."
  },
  // c5: Beauty
  {
    id: "p9", name: "Vitamin C Serum", price: 35.00, rating: 4.7, reviewCount: 890,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248593842-8d7b32ef85a8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571781526291-c477ebfd024b?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c5", stock: 500, description: "Glowing skin daily."
  },
  {
    id: "p10", name: "Premium Makeup Brush Set", price: 55.00, rating: 4.8, reviewCount: 340,
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512496015851-a1c8dc325732?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c5", stock: 200, description: "Professional application."
  },
  // c6: Gaming
  {
    id: "p11", name: "Mechanical Gaming Keyboard", price: 149.00, rating: 4.9, reviewCount: 670,
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c6", stock: 150, description: "Tactile feedback with RGB."
  },
  {
    id: "p12", name: "Wireless Gaming Mouse", price: 89.00, rating: 4.8, reviewCount: 450,
    images: [
      "https://images.unsplash.com/photo-1527814050087-379381547969?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615663245857-ac93bb5c1109?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c6", stock: 300, description: "Zero latency precision."
  },
  // c7: Automotive
  {
    id: "p13", name: "Smart Dash Cam", price: 129.00, rating: 4.6, reviewCount: 210,
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c7", stock: 80, description: "4K recording and GPS."
  },
  {
    id: "p14", name: "Premium Car Wax", price: 29.00, rating: 4.7, reviewCount: 150,
    images: [
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580274455191-1c62238fa333?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600577916048-804c9191e36c?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c7", stock: 400, description: "Ultimate showroom shine."
  },
  // c8: Toys
  {
    id: "p15", name: "Educational Robot Kit", price: 89.00, rating: 4.8, reviewCount: 320,
    images: [
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c8", stock: 120, description: "Learn coding through play."
  },
  {
    id: "p16", name: "Building Blocks Set", price: 59.00, rating: 4.9, reviewCount: 560,
    images: [
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515486191156-4dc119a0a6eb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558066535-71cb94e09f58?q=80&w=800&auto=format&fit=crop"
    ],
    variants: [], categoryId: "c8", stock: 200, description: "Limitless creativity."
  }
];

// Replicate to have more products
const baseLength = mockProducts.length;
for (let i = baseLength; i < 40; i++) {
  const base = mockProducts[i % baseLength];
  mockProducts.push({
    ...base,
    id: `p${i + 1}`,
    name: `${base.name} Pro`,
    price: base.price * 1.5,
    rating: Number((4.0 + (i % 10) * 0.1).toFixed(1)),
  });
}
