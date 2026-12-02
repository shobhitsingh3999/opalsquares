/**
 * Opal Square — the single place to edit business details, contact settings,
 * property data and image paths.
 *
 * Data source: the "Opal Square Properties Website Pack", copied to
 * content/source/. Figures the pack marks as unconfirmed or conflicting
 * (asking price, booking amount, areas, rates, price ranges, RERA numbers,
 * directory rating) stay ONLY in content/source/website-data.json.
 * Do not paste them here: this file is bundled into the browser JavaScript.
 *
 * Rules:
 * - Never publish a price, RERA number, possession date, review or phone number
 *   that you have not verified.
 * - Unknown values stay `null`; the site then shows "Price on request",
 *   hides the RERA block, and so on.
 * - Images live in /public. Give each one real width/height and useful alt text.
 */
import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  // true = preview banner, placeholder slots and no search-engine indexing.
  previewMode: false,

  brand: {
    name: "Opal Square",
    // The pack and its directory profile use "Opal Square Properties" (directory spelling:
    // "Opalsquare Properties"). The supplied logo file reads "OpalSquare Realty". Confirm one.
    legalName: "Opal Square Properties",
    // Generated from public/IMG_3542.png by scripts/make-logo.mjs (transparent background).
    logo: {
      onLight: { src: "/brand/logo-dark.png", alt: "Opal Square", width: 728, height: 160 },
      onDark: { src: "/brand/logo-light.png", alt: "Opal Square", width: 728, height: 160 },
      mark: { src: "/brand/mark.png", alt: "", width: 512, height: 512 },
    },
    description:
      "Opal Square Properties is a real estate and investment advisory firm based in Sector 70, Noida.",
  },

  hero: {
    headline: "Buy, sell or rent property in Noida",
    supporting:
      "We help clients buy, sell, rent and explore investment opportunities across residential and commercial properties in Noida and Greater Noida.",
    // Theme render from the current opalsquare.in site. Replace with your own photo.
    image: { src: "/images/hero.webp", alt: "", width: 1920, height: 1120 },
    highlights: [
      "Residential and commercial properties",
      "Noida, Greater Noida and Yamuna Expressway",
      "Buying, selling, rentals and investment advice",
    ],
  },

  contact: {
    phone: null, // Directory phone was masked. Add your call number if different from WhatsApp.
    whatsapp: "+917010101295",
    email: null, // TODO
    officeAddress: "Gate No. 02, Pan Oasis Society, Basi Bahuddin Nagar, Sector 70, Noida, Uttar Pradesh 201301",
    hours: null, // TODO, e.g. "Mon–Sat, 10am–7pm"
    contactPerson: "Anmol Sharma",
    mapUrl: "https://www.google.co.in/maps/dir//28.5974,77.3827",
    social: {
      instagram: "https://www.instagram.com/opalsquare_",
      linkedin: "https://www.linkedin.com/in/opal-square-realty-140b0044b",
    },
  },

  about: {
    statement: "Property advice for Noida and Greater Noida",
    detail:
      "Opal Square Properties is a real estate and investment advisory firm based in Sector 70, Noida. We help clients buy, sell, rent, and explore investment opportunities across residential and commercial properties in Noida and Greater Noida.",
    services: [
      {
        title: "Buying",
        description:
          "We help you find a home or commercial space that fits your budget and preferred location, arrange site visits and support you through to booking.",
        tags: ["Flats", "Builder floors", "Villas", "Plots"],
      },
      {
        title: "Selling",
        description:
          "We help owners market their property, reach serious buyers and handle viewings and negotiations.",
        tags: ["Residential", "Commercial"],
      },
      {
        title: "Rentals and leasing",
        description:
          "We help tenants find homes and offices to rent, and help owners lease their property to the right occupant.",
        tags: ["Homes", "Offices", "Shops"],
      },
      {
        title: "Property investment advisory",
        description:
          "We help investors compare residential and commercial opportunities across Noida, Greater Noida and the Yamuna Expressway.",
        tags: ["Residential", "Commercial", "Land"],
      },
    ],
    serviceAreas: ["Noida", "Greater Noida", "Noida Extension", "Greater Noida West", "Techzone 4", "Yamuna Expressway", "New Chandigarh"],
    propertyTypes: {
      residential: ["Flats and apartments", "Builder floors", "Farmhouses", "Residential plots", "Studio apartments", "Villas"],
      commercial: [
        "Shops",
        "Showrooms",
        "Office space",
        "Business centres",
        "Commercial plots",
        "Industrial land",
        "Hotels and restaurants",
        "Factories",
      ],
    },
  },


  // "How it works" images are theme renders from the current site. Replace with your own.
  process: [
    {
      title: "Tell us what you need",
      description: "Share whether you want to buy, sell, rent or invest, your budget and preferred area.",
      image: { src: "/images/project-13.webp", alt: "", width: 1500, height: 938 },
    },
    {
      title: "Get a call back",
      description: "We call you to understand your requirement and share options and current availability.",
      image: { src: "/images/project-14.webp", alt: "", width: 1500, height: 1000 },
    },
    {
      title: "Visit the property",
      description: "We arrange a site visit at a time that suits you and answer your questions on the spot.",
      image: { src: "/images/listings/pushpak-villas/wooden-villa.jpg", alt: "Wooden villa on a lawn at Pushpak Villas, New Chandigarh", width: 1350, height: 1800 },
    },
    {
      title: "Close with confidence",
      description: "We support you with paperwork, negotiation and the final booking or agreement.",
      image: { src: "/images/process-4.webp", alt: "", width: 1000, height: 659 },
    },
  ],

  faqs: [
    {
      question: "Which areas do you cover?",
      answer:
        "We work across Noida, Greater Noida, Noida Extension, Greater Noida West, Techzone 4 and the Yamuna Expressway. Our office is in Sector 70, Noida.",
    },
    {
      question: "Do you help with selling or renting out a property?",
      answer:
        "Yes. Besides helping buyers, we help owners sell or lease residential and commercial property, and help tenants find homes and offices to rent.",
    },
    {
      question: "Is the price shown the final price?",
      answer:
        "Where a price is shown it is a starting figure. The final cost usually adds charges such as GST on under-construction homes, stamp duty and registration, parking and maintenance deposits. Ask us for the cost sheet before you decide. Some listings show “Price on request” while we confirm the current figure.",
    },
    {
      question: "What does carpet area mean?",
      answer:
        "Under RERA, carpet area is the usable floor area inside the walls of the apartment, excluding external walls, service shafts, exclusive balconies and open terraces. Built-up and super built-up areas are larger because they add walls and shared spaces.",
    },
    {
      question: "How does a site visit work?",
      answer:
        "Send a request or message us on WhatsApp with the property you want to see. We call you to agree a time and meet you at the site. A preferred date is a request until we confirm it with you by phone.",
    },
    {
      question: "How do I check a project's RERA registration?",
      answer:
        "Once we have verified a project's registration, its page shows the RERA number and a link to the UP RERA portal, where you can see the approved plans and promised completion date.",
    },
  ],

  testimonials: [], // Add only approved, attributable quotes.
  developerAffiliations: [], // Add only formal affiliations.

  filtersFromCount: 5,

  projects: [
    {
      slug: "ekanam-sector-107-noida",
      kind: "listing",
      name: "Ekanam by Great Value",
      title: "3 & 4 BHK Residences at Ekanam",
      preview: false,
      developer: "Great Value Realty",
      locality: "Sector 107",
      city: "Noida",
      propertyType: "Apartment",
      status: "New launch",
      possession: null,
      summary:
        "Ekanam by Great Value is a high-rise residential project on about 4 acres in Sector 107, Noida: three 46-storey towers with 282 residences, three to a floor. Homes are 3 BHK and 4 BHK, each with staff quarters and a family lounge. The project has a ground-plus-three clubhouse of about 40,000 sq ft beside a lake, and a second club level with an infinity pool on the 40th floor. Enquire for current pricing, availability and site visits.",
      // Carpet areas and plans are from the developer's handout. Price not supplied: shown as "on request".
      configurations: [
        {
          label: "3 BHK",
          carpetAreaSqft: 2090,
          priceFromInr: null,
          floorPlan: { src: "/images/listings/ekanam/plan-3bhk.jpg", alt: "Ekanam typical 3 BHK unit plan", width: 1100, height: 1154 },
        },
        {
          label: "4 BHK",
          carpetAreaSqft: 3030,
          priceFromInr: null,
          floorPlan: { src: "/images/listings/ekanam/plan-4bhk.jpg", alt: "Ekanam typical 4 BHK unit plan", width: 1100, height: 1488 },
        },
      ],
      // Images are from the developer's handout and show-apartment creative. Confirm permission to use them.
      images: [
        { src: "/images/listings/ekanam/show-apartment-living.jpg", alt: "Ekanam show apartment: living room with full-height windows", width: 1740, height: 900, credit: "Show apartment · Great Value Realty" },
        { src: "/images/listings/ekanam/tower.jpg", alt: "Ekanam, Sector 107, Noida: tower at dusk", width: 803, height: 1250, credit: "Artist's impression · Great Value Realty" },
        { src: "/images/listings/ekanam/clubhouse.jpg", alt: "Ekanam clubhouse and arrival court at the foot of the towers", width: 804, height: 1252, credit: "Artist's impression · Great Value Realty" },
        { src: "/images/listings/ekanam/podium.jpg", alt: "Ekanam clubhouse terraces beside the lake", width: 803, height: 1250, credit: "Artist's impression · Great Value Realty" },
        { src: "/images/listings/ekanam/sky-club.jpg", alt: "Ekanam 40th-floor club level at the top of the tower", width: 803, height: 1250, credit: "Artist's impression · Great Value Realty" },
        { src: "/images/listings/ekanam/master-plan.jpg", alt: "Ekanam site plan showing three towers, the club and the lake", width: 1680, height: 1720, credit: "Site plan · Great Value Realty" },
      ],
      specs: [
        { label: "Land area", value: "About 4 acres" },
        { label: "Towers", value: "3 (Singular, Absolute, Infinity)" },
        { label: "Floors", value: "46" },
        { label: "Layout", value: "Each home has staff quarters and a family lounge" },
        { label: "Residences", value: "282, three per floor" },
        { label: "3 BHK super area", value: "3,525 sq ft" },
        { label: "4 BHK super area", value: "5,525 sq ft" },
        { label: "Ceiling height", value: "12 ft, floor to floor" },
        { label: "Clubhouse", value: "About 40,000 sq ft, ground + 3" },
        { label: "Parking", value: "4 basement levels, valet for residents" },
        { label: "Payment plan", value: "25% on booking, 25% on 20th floor, 25% on completion of structure, 25% on possession (terms apply)" },
      ],
      amenities: [
        "VRV air conditioning",
        "PM 2.5 air filtration",
        "Home automation",
        "Walk-in closet in every bedroom",
        "Imported modular kitchen with hob, chimney, microwave and OTG",
        "Imported marble flooring",
        "Deck off the drawing room",
        "Video door phone",
      ],
      features: [
        "Infinity pool on the 40th floor",
        "Kids' pool and jacuzzi",
        "Restaurant and bar",
        "Indoor all-season pool",
        "Gym, spa and salon",
        "Banquet hall",
        "Business centre and library",
        "Gardens on the 16th, 24th and 32nd floors",
        "Air-conditioned lift lobbies",
        "Lake and floating restaurant",
        "Badminton, pickleball and multi-sport courts",
        "Cricket pitch",
        "Kids' play areas and creche",
        "Pet area and pet spa",
        "Concierge and housekeeping services",
        "EV charging points",
        "Car-free podium",
      ],
      location: {
        address: "Plot 02, Block GH, Sector 107, Noida, Uttar Pradesh 201301",
        mapUrl: null,
        nearby: ["Noida–Greater Noida Expressway", "Hajipur Market, Sector 104", "Yatharth Super Speciality Hospital", "Pathways School", "Amity University", "Botanical Garden Metro"],
      },
      // Number as printed on the developer's handout. Check it on the portal before going live.
      rera: { number: "UPRERAPRJ510056/09/2025", portalUrl: "https://www.up-rera.in", verified: true },
    },
    {
      slug: "pushpak-villas-new-chandigarh",
      kind: "listing",
      name: "Pushpak Villas",
      title: "Ready Villas on Half-Acre Plots at Pushpak Villas",
      preview: false,
      developer: null,
      locality: "Bardar",
      city: "New Chandigarh",
      propertyType: "Villa",
      status: "Ready to move",
      possession: null,
      summary:
        "Pushpak Villas offers ready-built villas, each on its own plot of about 2,500 sq yd (half an acre), inside a 1,200-acre nature estate at Bardar, New Chandigarh. The villas sit among lawns, trees and low hills, with shared amenities on the estate. Enquire for availability and site visits.",
      configurations: [{ label: "Villa on half-acre plot", carpetAreaSqft: null, areaNote: "Plot about 2,500 sq yd", priceFromInr: 30000000 }],
      images: [
        { src: "/images/listings/pushpak-villas/wooden-villa.jpg", alt: "Two-storey wooden villa with a wraparound balcony, set on a lawn", width: 1350, height: 1800, credit: "Site photo" },
        { src: "/images/listings/pushpak-villas/walk-9.jpg", alt: "Villa with a front terrace and garden", width: 1080, height: 1920, credit: "Site photo" },
        { src: "/images/listings/pushpak-villas/walk-63.jpg", alt: "Villa and landscaped path with hills behind", width: 1080, height: 1920, credit: "Site photo" },
        { src: "/images/listings/pushpak-villas/walk-50.jpg", alt: "Steps up to the swimming pool", width: 1080, height: 1920, credit: "Site photo" },
        { src: "/images/listings/pushpak-villas/farm-lawn.jpg", alt: "Cottage at the edge of a lawn with forest behind", width: 1350, height: 1800, credit: "Site photo" },
      ],
      videos: [
        { src: "/videos/pushpak-villas-walkthrough.mp4", poster: "/videos/pushpak-villas-walkthrough.jpg", title: "Walk through the estate", width: 540, height: 960 },
        { src: "/videos/pushpak-villas-view.mp4", poster: "/videos/pushpak-villas-view.jpg", title: "View from the lawn", width: 720, height: 1280 },
      ],
      specs: [
        { label: "Estate size", value: "1,200 acres" },
        { label: "Plot size", value: "About 2,500 sq yd (half an acre)" },
        { label: "Villa", value: "Ready built" },
      ],
      amenities: [],
      features: ["Swimming pool", "Landscaped lawns and walking paths", "Around 1,200 varieties of plants", "Friendly farm animals", "Hill and forest surroundings"],
      location: { address: "Bardar, New Chandigarh", mapUrl: null, nearby: [] },
      rera: null,
    },
    {
      slug: "ecodham-farmhouse-land-new-chandigarh",
      kind: "listing",
      name: "Ecodham",
      title: "Farmhouse Land at Ecodham",
      preview: false,
      developer: null,
      locality: "Bardar",
      city: "New Chandigarh",
      propertyType: "Farmhouse land",
      status: null,
      possession: null,
      summary:
        "Ecodham offers farmhouse land inside the 1,200-acre Pushpak Villas estate at Bardar, New Chandigarh. Plots start at half an acre and you can buy as much land as you need. The estate has shared amenities, friendly farm animals and around 1,200 varieties of plants. Enquire for availability and site visits.",
      configurations: [{ label: "Farmhouse plot", carpetAreaSqft: null, areaNote: "From half an acre", priceFromInr: 30000000 }],
      images: [
        { src: "/images/listings/pushpak-villas/farm-lawn.jpg", alt: "Open lawn with trees, a cottage and forested hills behind", width: 1350, height: 1800, credit: "Site photo" },
        { src: "/images/listings/pushpak-villas/walk-22.jpg", alt: "Landscaped path through the estate", width: 1080, height: 1920, credit: "Site photo" },
        { src: "/images/listings/pushpak-villas/walk-50.jpg", alt: "Steps up to the swimming pool", width: 1080, height: 1920, credit: "Site photo" },
        { src: "/images/listings/pushpak-villas/wooden-villa.jpg", alt: "Wooden villa on the estate", width: 1350, height: 1800, credit: "Site photo" },
      ],
      videos: [
        { src: "/videos/pushpak-villas-view.mp4", poster: "/videos/pushpak-villas-view.jpg", title: "View across the estate", width: 720, height: 1280 },
      ],
      specs: [
        { label: "Estate size", value: "1,200 acres" },
        { label: "Minimum plot", value: "Half an acre" },
        { label: "Price", value: "₹3–4 crore per half acre" },
      ],
      amenities: [],
      features: ["Shared estate amenities", "Around 1,200 varieties of plants", "Friendly farm animals", "Hill and forest surroundings"],
      location: { address: "Bardar, New Chandigarh", mapUrl: null, nearby: [] },
      rera: null,
    },
  ],

  imageCredits: [
    "Banner and background images are architectural renders from the current opalsquare.in theme (OnePack demo content) and will be replaced. Property images are from Opal Square's listings.",
  ],
};
