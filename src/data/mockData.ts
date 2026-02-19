import destSantorini from "@/assets/dest-santorini.jpg";
import destBali from "@/assets/dest-bali.jpg";
import destSwiss from "@/assets/dest-swiss.jpg";
import destKyoto from "@/assets/dest-kyoto.jpg";
import destMaldives from "@/assets/dest-maldives.jpg";
import destDubai from "@/assets/dest-dubai.jpg";

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  region: string;
}

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  image: string;
  price: number;
  duration: string;
  rating: number;
  reviewCount: number;
  description: string;
  category: string;
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
  includes: string[];
  reviews: { name: string; rating: number; comment: string; date: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  location: string;
  comment: string;
  rating: number;
  trip: string;
}

export const destinations: Destination[] = [
  { id: "1", name: "Santorini", country: "Greece", image: destSantorini, rating: 4.9, reviewCount: 2340, description: "Iconic white-washed buildings and stunning sunsets over the Aegean Sea.", region: "Europe" },
  { id: "2", name: "Bali", country: "Indonesia", image: destBali, rating: 4.8, reviewCount: 3120, description: "Lush rice terraces, ancient temples, and vibrant culture.", region: "Asia" },
  { id: "3", name: "Swiss Alps", country: "Switzerland", image: destSwiss, rating: 4.9, reviewCount: 1890, description: "Majestic mountain peaks, pristine lakes, and charming villages.", region: "Europe" },
  { id: "4", name: "Kyoto", country: "Japan", image: destKyoto, rating: 4.8, reviewCount: 2670, description: "Ancient temples, cherry blossoms, and traditional Japanese culture.", region: "Asia" },
  { id: "5", name: "Maldives", country: "Maldives", image: destMaldives, rating: 4.9, reviewCount: 1560, description: "Crystal-clear waters, overwater bungalows, and marine paradise.", region: "Asia" },
  { id: "6", name: "Dubai", country: "UAE", image: destDubai, rating: 4.7, reviewCount: 4210, description: "Futuristic skyline, luxury shopping, and desert adventures.", region: "Middle East" },
];

export const packages: TourPackage[] = [
  {
    id: "1", title: "Santorini Dreamy Escape", destination: "Santorini, Greece", image: destSantorini,
    price: 1299, duration: "5 Days / 4 Nights", rating: 4.9, reviewCount: 312, category: "Romance",
    description: "Experience the magic of Santorini with breathtaking caldera views, wine tasting, and sunset cruises. This carefully curated package includes luxury cave hotel stays and private transfers.",
    highlights: ["Caldera sunset cruise", "Wine tasting tour", "Private catamaran ride", "Oia walking tour"],
    itinerary: [
      { day: 1, title: "Arrival & Fira Exploration", description: "Airport pickup, check into your cave hotel, and explore the charming streets of Fira." },
      { day: 2, title: "Caldera Hiking & Wine Tasting", description: "Hike the scenic caldera trail from Fira to Oia, followed by a premium wine tasting experience." },
      { day: 3, title: "Sunset Catamaran Cruise", description: "Board a luxury catamaran for a full-day cruise around the island with swimming and a BBQ lunch." },
      { day: 4, title: "Beach Day & Cultural Tour", description: "Visit Red Beach and Akrotiri archaeological site, then enjoy a traditional Greek dinner." },
      { day: 5, title: "Departure", description: "Leisurely breakfast with caldera views before airport transfer." },
    ],
    includes: ["4-night cave hotel", "Daily breakfast", "Airport transfers", "Catamaran cruise", "Wine tour"],
    reviews: [
      { name: "Sarah M.", rating: 5, comment: "Absolutely magical! The sunset cruise was unforgettable.", date: "2025-11-15" },
      { name: "James K.", rating: 5, comment: "Best trip of our lives. Every detail was perfect.", date: "2025-10-22" },
      { name: "Emily R.", rating: 4, comment: "Beautiful destination, great organization. Highly recommend!", date: "2025-09-30" },
    ],
  },
  {
    id: "2", title: "Bali Cultural Adventure", destination: "Bali, Indonesia", image: destBali,
    price: 899, duration: "7 Days / 6 Nights", rating: 4.8, reviewCount: 458, category: "Adventure",
    description: "Immerse yourself in Bali's rich culture with temple visits, rice terrace treks, and traditional cooking classes.",
    highlights: ["Ubud rice terrace trek", "Temple ceremonies", "Cooking class", "Waterfall visit"],
    itinerary: [
      { day: 1, title: "Welcome to Bali", description: "Airport pickup and settle into your Ubud villa surrounded by rice fields." },
      { day: 2, title: "Tegallalang Rice Terraces", description: "Trek through iconic rice terraces and visit a local coffee plantation." },
      { day: 3, title: "Temple Tour", description: "Visit Tirta Empul, Gunung Kawi, and experience a traditional blessing ceremony." },
      { day: 4, title: "Cooking & Culture", description: "Morning market visit and hands-on Balinese cooking class." },
      { day: 5, title: "Waterfall Chase", description: "Visit the hidden waterfalls of Sekumpul and Gitgit." },
      { day: 6, title: "Beach & Sunset", description: "Transfer to Seminyak for beach time and Tanah Lot sunset." },
      { day: 7, title: "Departure", description: "Final morning at leisure before airport transfer." },
    ],
    includes: ["6-night villa stay", "Daily breakfast", "All transfers", "Cooking class", "Temple entrance fees"],
    reviews: [
      { name: "Michael T.", rating: 5, comment: "Bali exceeded all expectations. The cooking class was a highlight!", date: "2025-12-01" },
      { name: "Lisa W.", rating: 4, comment: "Great itinerary, wonderful guides. Would do it again!", date: "2025-11-10" },
    ],
  },
  {
    id: "3", title: "Swiss Alpine Wonder", destination: "Swiss Alps, Switzerland", image: destSwiss,
    price: 2199, duration: "6 Days / 5 Nights", rating: 4.9, reviewCount: 189, category: "Nature",
    description: "Journey through Switzerland's most spectacular alpine scenery with scenic train rides and mountain excursions.",
    highlights: ["Glacier Express ride", "Jungfraujoch visit", "Lake Lucerne cruise", "Chocolate factory tour"],
    itinerary: [
      { day: 1, title: "Zurich Arrival", description: "Arrive in Zurich and transfer to Lucerne for lakeside relaxation." },
      { day: 2, title: "Mount Pilatus", description: "Golden Round Trip to Mount Pilatus with gondola and cogwheel railway." },
      { day: 3, title: "Interlaken & Jungfraujoch", description: "Train to 'Top of Europe' at 3,454m for panoramic Alpine views." },
      { day: 4, title: "Glacier Express", description: "Board the iconic Glacier Express through stunning mountain passes." },
      { day: 5, title: "Zermatt & Matterhorn", description: "Explore Zermatt village and take the Gornergrat railway for Matterhorn views." },
      { day: 6, title: "Departure", description: "Transfer to Geneva or Zurich airport." },
    ],
    includes: ["5-night hotels", "Swiss Travel Pass", "Glacier Express tickets", "Daily breakfast", "All transfers"],
    reviews: [
      { name: "David L.", rating: 5, comment: "Switzerland is breathtaking. The Glacier Express was surreal!", date: "2025-10-05" },
    ],
  },
  {
    id: "4", title: "Maldives Luxury Retreat", destination: "Maldives", image: destMaldives,
    price: 3499, duration: "5 Days / 4 Nights", rating: 4.9, reviewCount: 276, category: "Luxury",
    description: "Ultimate luxury in an overwater villa with private pool, spa treatments, and underwater dining.",
    highlights: ["Overwater villa", "Snorkeling safari", "Sunset dolphin cruise", "Spa treatments"],
    itinerary: [
      { day: 1, title: "Paradise Arrival", description: "Seaplane transfer to your private island resort and settle into your overwater villa." },
      { day: 2, title: "Marine Adventure", description: "Guided snorkeling safari to discover vibrant coral reefs and marine life." },
      { day: 3, title: "Relaxation Day", description: "Spa treatments, private beach time, and sunset dolphin cruise." },
      { day: 4, title: "Water Sports & Dining", description: "Try kayaking and paddleboarding, enjoy underwater restaurant dinner." },
      { day: 5, title: "Farewell", description: "Sunrise yoga and farewell breakfast before seaplane departure." },
    ],
    includes: ["4-night overwater villa", "All meals", "Seaplane transfers", "Snorkeling gear", "2 spa sessions"],
    reviews: [
      { name: "Anna P.", rating: 5, comment: "Pure paradise! The overwater villa was a dream come true.", date: "2025-11-20" },
      { name: "Robert H.", rating: 5, comment: "Worth every penny. The underwater restaurant was incredible.", date: "2025-10-15" },
    ],
  },
  {
    id: "5", title: "Kyoto Cherry Blossom Tour", destination: "Kyoto, Japan", image: destKyoto,
    price: 1599, duration: "6 Days / 5 Nights", rating: 4.8, reviewCount: 345, category: "Culture",
    description: "Witness the enchanting cherry blossom season while exploring Kyoto's ancient temples and traditional culture.",
    highlights: ["Cherry blossom viewing", "Tea ceremony", "Bamboo grove walk", "Geisha district tour"],
    itinerary: [
      { day: 1, title: "Arrival in Kyoto", description: "Settle into a traditional ryokan and evening walk through Gion district." },
      { day: 2, title: "Temple Trail", description: "Visit Kinkaku-ji, Ryoan-ji, and Ninna-ji temples with cherry blossoms." },
      { day: 3, title: "Arashiyama District", description: "Bamboo Grove walk, Monkey Park visit, and riverside cherry blossom picnic." },
      { day: 4, title: "Cultural Immersion", description: "Traditional tea ceremony, kimono wearing experience, and calligraphy class." },
      { day: 5, title: "Fushimi & Nara Day Trip", description: "Fushimi Inari shrine and Nara deer park excursion." },
      { day: 6, title: "Departure", description: "Morning visit to Philosopher's Path before departure." },
    ],
    includes: ["5-night ryokan stay", "Daily breakfast", "Tea ceremony", "All entrance fees", "Rail pass"],
    reviews: [
      { name: "Sophie C.", rating: 5, comment: "Cherry blossom season in Kyoto is pure magic!", date: "2025-04-10" },
    ],
  },
  {
    id: "6", title: "Dubai Extravaganza", destination: "Dubai, UAE", image: destDubai,
    price: 1899, duration: "5 Days / 4 Nights", rating: 4.7, reviewCount: 523, category: "Luxury",
    description: "Experience the glamour of Dubai with desert safaris, luxury shopping, and architectural wonders.",
    highlights: ["Desert safari", "Burj Khalifa visit", "Dhow cruise dinner", "Gold Souk tour"],
    itinerary: [
      { day: 1, title: "Dubai Arrival", description: "Check into a 5-star hotel and evening Dubai Marina walk." },
      { day: 2, title: "City of Wonders", description: "Visit Burj Khalifa, Dubai Mall, and Dubai Fountain show." },
      { day: 3, title: "Desert Adventure", description: "Full-day desert safari with dune bashing, camel ride, and BBQ dinner." },
      { day: 4, title: "Culture & Shopping", description: "Old Dubai tour, Gold Souk, spice market, and evening Dhow cruise." },
      { day: 5, title: "Departure", description: "Morning at Jumeirah Beach before airport transfer." },
    ],
    includes: ["4-night 5-star hotel", "Desert safari", "Burj Khalifa tickets", "Dhow cruise dinner", "All transfers"],
    reviews: [
      { name: "Ahmed K.", rating: 5, comment: "Dubai is incredible! The desert safari was unforgettable.", date: "2025-11-08" },
      { name: "Maria G.", rating: 4, comment: "Amazing city with so much to offer. Great package!", date: "2025-10-25" },
    ],
  },
];

export const testimonials: Testimonial[] = [
  { id: "1", name: "Sarah Mitchell", avatar: "SM", location: "New York, USA", comment: "Wanderlust made our honeymoon absolutely perfect. Every detail was thoughtfully planned, and the Santorini package exceeded our wildest dreams!", rating: 5, trip: "Santorini Escape" },
  { id: "2", name: "James Chen", avatar: "JC", location: "London, UK", comment: "The Swiss Alps tour was breathtaking. From the Glacier Express to Jungfraujoch, every moment was magical. Highly recommend!", rating: 5, trip: "Swiss Alpine Wonder" },
  { id: "3", name: "Priya Sharma", avatar: "PS", location: "Mumbai, India", comment: "Our Bali trip was a life-changing experience. The cultural immersion and beautiful landscapes left us speechless. Thank you, Wanderlust!", rating: 5, trip: "Bali Adventure" },
  { id: "4", name: "Marco Rossi", avatar: "MR", location: "Rome, Italy", comment: "The Maldives retreat was pure luxury. Waking up in an overwater villa with the ocean beneath us was surreal. Best vacation ever!", rating: 5, trip: "Maldives Retreat" },
];
