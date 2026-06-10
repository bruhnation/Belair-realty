export const navLinks = [
  {
    label: "Listings",
    href: "#",
    children: [
      { label: "Featured", href: "#" },
      { label: "Sold", href: "#" },
      { label: "MLS Search", href: "#" },
    ],
  },
  {
    label: "Neighbourhoods",
    href: "#",
    children: [
      { label: "Vancouver", href: "#" },
      { label: "Burnaby", href: "#" },
      { label: "North Vancouver", href: "#" },
      { label: "Coquitlam", href: "#" },
      { label: "Port Coquitlam", href: "#" },
      { label: "Port Moody", href: "#" },
      { label: "New Westminster", href: "#" },
      { label: "Fraser Valley", href: "#" },
    ],
  },
  { label: "Associates", href: "#associates" },
  {
    label: "Services",
    href: "#",
    children: [
      { label: "Selling", href: "#" },
      { label: "Buying", href: "#" },
      { label: "Investment", href: "#" },
      { label: "Custom Homes", href: "#" },
    ],
  },
  {
    label: "About",
    href: "#",
    children: [
      { label: "About", href: "#" },
      { label: "Testimonials", href: "#" },
    ],
  },
  { label: "Contact", href: "#" },
];

export const neighbourhoods = [
  "Vancouver",
  "Burnaby",
  "Coquitlam",
  "New Westminster",
  "North Vancouver",
  "Port Coquitlam",
  "Port Moody",
  "Fraser Valley",
];

export type Listing = {
  id: string;
  type: string;
  address: string;
  neighbourhood: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  href: string;
};

export const featuredListings: Listing[] = [
  {
    id: "263138566",
    type: "Apartment/Condo",
    address: "217 9399 ODLIN ROAD",
    neighbourhood: "Richmond, West Cambie",
    price: "$579,999",
    beds: 2,
    baths: 2,
    sqft: "865 Sq ft",
    image:
      "https://dvvjkgh94f2v6.cloudfront.net/8ab08887/263138566/83dcefb7.jpeg",
    href: "#",
  },
  {
    id: "263144562",
    type: "Single Family Residence",
    address: "11391 THORPE ROAD",
    neighbourhood: "Richmond, East Cambie",
    price: "$1,299,000",
    beds: 1,
    baths: 1,
    sqft: "564 Sq ft",
    image:
      "https://dvvjkgh94f2v6.cloudfront.net/8ab08887/263144562/83dcefb7.jpeg",
    href: "#",
  },
  {
    id: "263153493",
    type: "Apartment/Condo",
    address: "2703 488 SW MARINE DRIVE",
    neighbourhood: "Vancouver, Marpole",
    price: "$629,000",
    beds: 2,
    baths: 1,
    sqft: "636 Sq ft",
    image:
      "https://dvvjkgh94f2v6.cloudfront.net/8ab08887/263153493/83dcefb7.jpeg",
    href: "#",
  },
  {
    id: "263145269",
    type: "Apartment/Condo",
    address: "115 6033 KATSURA STREET",
    neighbourhood: "Richmond, McLennan North",
    price: "$739,000",
    beds: 3,
    baths: 2,
    sqft: "1,219 Sq ft",
    image:
      "https://dvvjkgh94f2v6.cloudfront.net/8ab08887/263145269/83dcefb7.jpeg",
    href: "#",
  },
];

export const soldListings: Listing[] = [
  {
    id: "13354",
    type: "Single Family Residence",
    address: "211 N INGLETON AVE. BURNABY",
    neighbourhood: "Burnaby",
    price: "",
    beds: 6,
    baths: 3.5,
    sqft: "3,600 Sq ft",
    image:
      "https://belairrealty.ca/wp-content/uploads/2026/05/Screenshot-2026-05-25-at-12.33.06-PM-e1779737627319.png",
    href: "#",
  },
  {
    id: "13321",
    type: "Apartment/Condo",
    address: "1002 1323 HOMER STREET",
    neighbourhood: "Vancouver West, Yaletown",
    price: "$649,000",
    beds: 1,
    baths: 1,
    sqft: "751 Sq ft",
    image:
      "https://belairrealty.ca/wp-content/uploads/2026/04/3ea5c1a7-884b-4f83-84ae-b02ed1ab778983dcefb7.jpeg",
    href: "#",
  },
  {
    id: "13313",
    type: "Apartment/Condo",
    address: "314 600 ROCHESTER AVENUE",
    neighbourhood: "Coquitlam, Coquitlam West",
    price: "$779,900",
    beds: 2,
    baths: 2,
    sqft: "860 Sq ft",
    image:
      "https://belairrealty.ca/wp-content/uploads/2026/04/0934af8a-6327-423d-a007-809460fc72af83dcefb7.jpeg",
    href: "#",
  },
  {
    id: "13272",
    type: "Single Family Residence",
    address: "2672 LINCOLN AVENUE",
    neighbourhood: "Port Coquitlam, Woodland Acres PQ",
    price: "$1,449,900",
    beds: 5,
    baths: 3,
    sqft: "2,084 Sq ft",
    image:
      "https://belairrealty.ca/wp-content/uploads/2026/04/b8c85722-f58f-404e-90f1-02a64bd290c083dcefb7.jpeg",
    href: "#",
  },
];

export type Associate = {
  id: string;
  name: string;
  title: string;
  phone: string;
  image: string;
  href: string;
  social?: {
    facebook?: string;
    linkedin?: string;
    instagram?: string;
  };
};

export const associates: Associate[] = [
  {
    id: "67",
    name: "Toni Sing",
    title: "Personal Real Estate Corporation",
    phone: "604-808-3783",
    image: "https://belairrealty.ca/wp-content/uploads/2020/03/pic02.jpg",
    href: "#",
    social: {
      facebook: "https://www.facebook.com/ToniSingRealEstate/",
      linkedin: "https://www.linkedin.com/in/tonisingrealestate/",
      instagram: "https://www.instagram.com/singrealestate/",
    },
  },
  {
    id: "61",
    name: "Frank Muoio",
    title: "Personal Real Estate Corporation",
    phone: "604-837-6427",
    image:
      "https://belairrealty.ca/wp-content/uploads/2020/03/frank-pic-1.jpg",
    href: "#",
    social: {
      instagram: "https://www.instagram.com/frankmuoio_realestate/",
    },
  },
  {
    id: "108",
    name: "Warren Sing",
    title: "Personal Real Estate Corporation",
    phone: "604-617-0225",
    image: "https://belairrealty.ca/wp-content/uploads/2020/04/warren-pic.jpg",
    href: "#",
    social: {
      facebook: "https://www.facebook.com/warren.sing.9",
      linkedin: "https://www.linkedin.com/in/warren-sing-33a30b17/",
      instagram: "https://www.instagram.com/singrealestate/",
    },
  },
  {
    id: "12152",
    name: "Gerald Soong",
    title: "Associate Broker",
    phone: "604-761-5803",
    image:
      "https://belairrealty.ca/wp-content/uploads/2025/10/Gerald-Soong-683x1024.jpg",
    href: "#",
  },
  {
    id: "12150",
    name: "Nayan Bhai",
    title: "Personal Real Estate Corporation",
    phone: "778-885-7534",
    image:
      "https://belairrealty.ca/wp-content/uploads/2025/10/Nayan-Bhai-683x1024.jpg",
    href: "#",
  },
  {
    id: "69",
    name: "Angela Xu",
    title: "Personal Real Estate Corporation",
    phone: "604-783-3386",
    image:
      "https://belairrealty.ca/wp-content/uploads/2020/03/HEADSHOT-2025-722x1024.jpg",
    href: "#",
    social: {
      facebook: "https://www.facebook.com/angela.xu.3386",
      linkedin: "https://www.linkedin.com/in/angela-xu-53ba285a/",
      instagram: "https://www.instagram.com/singrealestate/",
    },
  },
  {
    id: "65",
    name: "Jim Sing",
    title: "Managing Broker",
    phone: "",
    image: "https://belairrealty.ca/wp-content/uploads/2020/04/jim-pic.jpg",
    href: "#",
    social: {
      instagram: "https://www.instagram.com/belairrealtygroupltd/",
    },
  },
  {
    id: "63",
    name: "Gino Muoio",
    title: "Now Retired",
    phone: "",
    image: "https://belairrealty.ca/wp-content/uploads/2020/03/gino-pic-1.jpg",
    href: "#",
  },
];

export const footerLinks = {
  main: [
    { label: "Home", href: "#" },
    { label: "Search Listings", href: "#" },
    { label: "Selling Real Estate", href: "#" },
    { label: "Buying Real Estate", href: "#" },
    { label: "Real Estate Investment", href: "#" },
    { label: "Custom Homes", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
  ],
  neighbourhoods: neighbourhoods.map((n) => ({ label: n, href: "#" })),
};
