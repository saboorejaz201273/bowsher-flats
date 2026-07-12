export type ApartmentType =
  | "Luxury"
  | "Studio"
  | "Family"
  | "Furnished"
  | "Pet Friendly"
  | "Budget"
  | "Student Housing"
  | "Penthouse";

export interface Apartment {
  id: string;
  name: string;
  location: string;
  city: string;
  type: ApartmentType;
  rent: number;
  deposit: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  available: boolean;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  featured: boolean;
  lat: number;
  lng: number;
}

export interface City {
  id: string;
  name: string;
  country: string;
  image: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: number;
  review: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}
