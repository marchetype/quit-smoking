export interface Product {
  id: string;
  name: string;         // "Cigarettes"
  pricePerPack: number; // entered by the user
}

export interface Purchase {
  productId: string;
  date: string;         // "2027-01-15"
  packs: number;
}

export interface UserProfile {
  products: Product[];
  estimatedPacksPerWeek: Record<string, number>; // keyed by product id
  purchases: Purchase[];
}