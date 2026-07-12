import { City, Testimonial, BlogPost } from "@/types";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const cities: City[] = [
  { id: "dubai", name: "Dubai", country: "UAE", image: img("photo-1512453979798-5ea266f8880c"), count: 482 },
  { id: "abu-dhabi", name: "Abu Dhabi", country: "UAE", image: img("photo-1580418827493-f2b22c0a76cb"), count: 214 },
  { id: "sharjah", name: "Sharjah", country: "UAE", image: img("photo-1595877244574-e90ce41ce089"), count: 96 },
  { id: "ajman", name: "Ajman", country: "UAE", image: img("photo-1596178060810-72660fa0899c"), count: 58 },
  { id: "rak", name: "Ras Al Khaimah", country: "UAE", image: img("photo-1580977276076-ae4b8c219b8e"), count: 41 },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sara Al Mansoori",
    country: "UAE",
    rating: 5,
    review:
      "The whole process felt effortless — verified listings, clear pricing, and the agent was responsive at every step. We moved in within a week.",
    image: img("photo-1544005313-94ddf0286df2"),
  },
  {
    id: "t2",
    name: "James Whitfield",
    country: "United Kingdom",
    rating: 5,
    review:
      "Relocating from London felt daunting, but the platform's virtual tours and transparent deposit terms made the decision easy from abroad.",
    image: img("photo-1500648767791-00dcc994a43e"),
  },
  {
    id: "t3",
    name: "Amara Okafor",
    country: "Nigeria",
    rating: 4,
    review:
      "Loved the comparison tools and how easy it was to filter by amenities that actually mattered to my family, like a play area and pool.",
    image: img("photo-1531123897727-8f129e1688ce"),
  },
  {
    id: "t4",
    name: "Ken Watanabe",
    country: "Japan",
    rating: 5,
    review:
      "Booking a viewing and signing the lease online saved me a dozen back-and-forth emails. Genuinely the smoothest rental experience I've had.",
    image: img("photo-1506794778202-cad84cf45f1d"),
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "apartment-renting-tips",
    title: "10 Apartment Renting Tips Every First-Time Tenant Should Know",
    excerpt:
      "From reading the fine print to timing your move, here's what to check before you sign your first lease.",
    category: "Renting Tips",
    date: "2026-06-02",
    image: img("photo-1560518883-ce09059eeffa"),
    readTime: "6 min read",
  },
  {
    id: "how-to-choose-apartment",
    title: "How to Choose the Right Apartment for Your Lifestyle",
    excerpt:
      "Commute, community, and floor plan all matter — a practical framework for narrowing down your shortlist.",
    category: "Guides",
    date: "2026-05-18",
    image: img("photo-1522708323590-d24dbb6b0267"),
    readTime: "5 min read",
  },
  {
    id: "moving-guide",
    title: "The Complete Moving Guide: Two Weeks Out to Move-In Day",
    excerpt:
      "A day-by-day checklist that keeps your move on schedule, from packing to utility transfers.",
    category: "Moving",
    date: "2026-05-02",
    image: img("photo-1600585154340-be6161a56a0c"),
    readTime: "8 min read",
  },
  {
    id: "rental-market-updates",
    title: "Q2 Rental Market Update: What's Changing Across the Emirates",
    excerpt:
      "Rent trends, new supply, and what they mean for tenants shopping this quarter.",
    category: "Market Updates",
    date: "2026-04-20",
    image: img("photo-1486406146926-c627a92ad1ab"),
    readTime: "4 min read",
  },
];

export const amenitiesList = [
  "Swimming Pool",
  "Gym",
  "Parking",
  "Security",
  "WiFi",
  "Air Conditioning",
  "Balcony",
  "Garden",
  "Elevator",
  "Kids Play Area",
];

export const whyChooseUs = [
  { title: "Verified Listings", description: "Every property is inspected and confirmed before it goes live." },
  { title: "No Hidden Charges", description: "The rent you see includes every mandatory fee, always." },
  { title: "Trusted Property Owners", description: "We vet owners and agents so you deal with real, accountable people." },
  { title: "Secure Booking", description: "Encrypted payments and contracts protect both sides of every deal." },
  { title: "24/7 Customer Support", description: "Reach a real person any time, day or night, in-app or by phone." },
  { title: "Flexible Rental Plans", description: "Monthly, quarterly, or annual terms built around how you live." },
  { title: "Modern Apartments", description: "Recently built or renovated homes with contemporary finishes." },
  { title: "Easy Online Payments", description: "Pay rent, deposits, and fees from one secure dashboard." },
];

export const howItWorks = [
  { step: "01", title: "Search Apartments", description: "Filter by city, budget, and the amenities that matter to you." },
  { step: "02", title: "Compare Properties", description: "Shortlist favorites and compare rent, size, and location side by side." },
  { step: "03", title: "Schedule a Visit", description: "Book an in-person or virtual tour at a time that suits you." },
  { step: "04", title: "Book Online", description: "Sign digitally and pay securely to lock in your new home." },
];

export const categories = [
  { name: "Luxury Apartments", type: "Luxury", image: img("photo-1600607687939-ce8a6c25118c") },
  { name: "Studio Apartments", type: "Studio", image: img("photo-1522708323590-d24dbb6b0267") },
  { name: "Family Apartments", type: "Family", image: img("photo-1568605114967-8130f3a36994") },
  { name: "Furnished Apartments", type: "Furnished", image: img("photo-1512918728675-ed5a9ecdebfd") },
  { name: "Pet Friendly", type: "Pet Friendly", image: img("photo-1600047509807-ba8f99d2cdde") },
  { name: "Budget Apartments", type: "Budget", image: img("photo-1502672260266-1c1ef2d93688") },
  { name: "Student Housing", type: "Student Housing", image: img("photo-1522202176988-66273c2fd55f") },
  { name: "Luxury Penthouses", type: "Penthouse", image: img("photo-1512917774080-9991f1c4c750") },
];
