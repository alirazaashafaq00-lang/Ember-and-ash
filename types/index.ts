export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  tags?: string[];
}

export type MenuCategory =
  | "Starters"
  | "From the Fire"
  | "Mains"
  | "Desserts"
  | "Drinks";

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface ReservationDetails {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
}
