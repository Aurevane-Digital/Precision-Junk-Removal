export const BRAND = {
  name: 'Precision Junk Removal',
  region: 'Northwest Arkansas',
  phoneDisplay: '(479) 348-0926',
  phoneHref: 'tel:4793480926',
  email: 'precisionjunkremovalnwa@gmail.com',
  emailHref: 'mailto:precisionjunkremovalnwa@gmail.com',
  facebookUrl: 'https://www.facebook.com/share/1Cry2G2erA/?mibextid=wwXIfr',
  instagramUrl: 'https://www.instagram.com/precisionjunkco?igsh=MW5ycnR5bm1hNnBoNA%3D%3D&utm_source=qr',
  developerName: 'Aurevane Digital',
  developerUrl: 'https://aurevanedigital.vercel.app',
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDGG15Nq3dQzjtpEZpBOnGeaTU65FhVeAZ8G5GGuShPDqs8cyCg6GHCFdndn_uouXL17THWEc9H1YAy-hCh4aRnhzNqof7s81tGN_s34ks5f0AWbTUTPgnxT-zteeYqWGCFBxISTduzjWvjcj73tgdgYeGRZXcg9jPPgR8Yf3xHz7e6EfHqz4RM5X9JCFoRYk6XON_Q5E3L7yBMcEVHp85C3Eyh2mtnEDL_XdvfnF8qhun_z58gNbF-142j',
  heroImageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBxOUGtmvbsC-wR7aN8U8dtYcocKSFN3Yk8EXNCxD07aYkK5WPBY8GAVD0nNV9UCZRWOSsHUOdVGcigt4eyjo978kB47r5a-h6o93nOMCFoKyCXGU-qeNhmiNXsaQyaglDMOzMp2uGV47YWjbsXQK5r173aIuV4QPR9FZtXvAUtUSrcglN-2yDFlJPkIXS3pfMIMrdND0xZ9Q4cU1XMtH3MLgL2eVtLiCR2V0EhsgEXIdnxN7Fx-p5PHw',
  biggerJobsImageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrC1lUQClohkQ4NBpsPszUZq9yxXgKBLC1TlFAVsfqw2YpS2k5aGHQIQDlQ17MQOskxC3ekdRkNrG0kUkdSz_8ddoRfEJNpBLZ9eQFDNuxeNYWXgB4HW5Z3-3juClYjaktu4hp9-WFKKCcDSr0l1pxSaa8md-7GNSaIx7gix8lzzKvaKGoey1UqBk-OVZCfuo3Ctp1uzSnR_qJ9_0SZd1unN7-hC3LJiOBla2lQvXo_79_UknrBjHkWhF0Uf4RL9vA',
  developerLogoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAajR9-g3rcIqCtinnyfmCsX0xCHmmadtueLnor_tehZiW11sOj2xw5FXTZM-zCR-GbnSKB7OcyUQUjoPzBB6rxIUhfWjWvCrBY5j5thPl5gfBUcxIdZLysw-AkQJXCLGMcNyYXklakZKmPqSqhMhe7_VCkxk-wciAi8N5C9mt1NUB-OGHSSWLGOEierU94qiXp_6SH9RXHM-PvvBFgOPnDHKFJCub3AFR_IoR4QQ7QcQFl3VK14QPndC8C',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'About', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_ITEMS = [
  'Licensed & Insured',
  'Same-Day & Next-Day',
  'Upfront Pricing',
  'Residential & Commercial',
];

export const QUOTE_SERVICE_OPTIONS = [
  'Single item',
  'Full cleanout',
  'Construction debris',
  'Equipment work',
  'Commercial',
  'Trailer rental',
] as const;

export type QuoteServiceOption = (typeof QUOTE_SERVICE_OPTIONS)[number];

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  imageAlt: string;
  quoteOption: QuoteServiceOption;
  includedItems: string[];
  turnaround: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    title: 'Residential Junk Removal',
    shortDescription: 'Furniture, appliances, mattresses, garage cleanouts, and estate hauls.',
    fullDescription:
      'We handle the heavy lifting inside and outside your home—removing bulky furniture, worn-out appliances, mattresses, and full garage, attic, or estate cleanouts while sweeping up when the job is done.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDnIBNfDikK0eyyckxiin__QGP4VQ4ZxwOHup8yzCCY-Awt1jTNhpAzHczDzcc6tYIyz7z90KVnKS4B44HUKEjXjKd-uKCEuOPsWCpkgyt9IcNCAAc4FctItL_dnXyX7jc6P5UF2PEjW5g92LkgE3ywKp5wGopLK0B1j5a2dNygTJ9HUsbBQuElHRcNy6t1d5vW7I-wj5_Lijqjgn0i4QlasfZf0QC2Rl8wwMoWa6HU8jpW29NndHg5kXsqsjyx',
    imageAlt: 'Residential junk removal garage cleanout',
    quoteOption: 'Full cleanout',
    includedItems: [
      'Couches, beds, mattresses & dressers',
      'Washers, dryers, refrigerators & gym equipment',
      'Garage, shed, basement & estate cleanouts',
      'Full sweep-up after loading',
    ],
    turnaround: 'Same-day & next-day pickups across NWA',
  },
  {
    id: 'commercial',
    title: 'Commercial Cleanout',
    shortDescription: 'Office furniture, retail fixtures, storage bays, and property turnovers.',
    fullDescription:
      'Reliable cleanouts for property managers, contractors, offices, and retail spaces. We work quickly around your schedule to clear suites, warehouses, and rental turnovers with upfront commercial pricing.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC6AHZiuzbR9pCK1e7ugfLLpN7QSeF0-fh3xGJNaGOWFcOq26r9e8CHhhkGnBvo47K5Sd2GK1o00qR5fE6lsdLJ7x0zQ-ockyXoISnqr0WVrvttLXnHYVNuR3zfW7qhKsFkLPVIVRYnphqIGa5egWs_v4HIcIHMAP-TLhMNCNFfAruQUd6U4AnGZmr2baSBlnHRM2zvoZtQfrB2TooO2ppkX5RHM0v89bfYTFER_Dk7rjxW-Ygi0aXKMVj-FA',
    imageAlt: 'Commercial office and warehouse cleanout',
    quoteOption: 'Commercial',
    includedItems: [
      'Office desks, chairs, cubicles & filing cabinets',
      'Retail shelving, racks & display fixtures',
      'Storage bay & warehouse clear-outs',
      'Apartment & rental property turnovers',
    ],
    turnaround: 'Flexible scheduling including early mornings',
  },
  {
    id: 'construction',
    title: 'Construction Debris',
    shortDescription: 'Drywall, scrap lumber, pallets, and remodel tear-out.',
    fullDescription:
      'Keep your job site clean and safe. Our crew loads and hauls remodel tear-out, decking boards, drywall, pallets, and mixed construction scraps straight from driveways or active work sites.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdF85ZpWMOLsCZZaffon8EI4V1F3hcGNhrME6la-e9qOEWFn3XtZN80RzbNgZaOtoB1GHcDYYiIQ_oKIiCgHkhQLQ_4gMEMbv1RwboFiY76aohg2soBbe_lJpIkoa3eShtuprls4T_cS6AfRKuCW-NTyJ-d0svJbtawVyR4cKxvUDm1eInim-rUthJ58o15SLQu91moZxCnaO2LHVQXj29Ens-CKER62hkoIBvfNR_lVXntZpmif0EOCxgu1U_',
    imageAlt: 'Construction debris and lumber hauling',
    quoteOption: 'Construction debris',
    includedItems: [
      'Drywall, trim, doors & flooring tear-out',
      'Old deck boards, fencing & scrap lumber',
      'Pallets, packaging & framing scraps',
      'Sweep-down of driveways and staging areas',
    ],
    turnaround: 'Fast job-site dispatch across Benton & Washington Counties',
  },
  {
    id: 'sameday',
    title: 'Same-Day Service',
    shortDescription: 'Fast turnaround for urgent cleanouts, move-outs, and curb pickups.',
    fullDescription:
      'In a pinch before closing, inspection, or move-out? Call early or send a photo for same-day and next-day availability across Northwest Arkansas whenever trucks are open.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC6bkTeut1dk_s4yTWh9yBjKL2Lw0fYsguD2Mb8zyDhB8KFUmdrkUPePvqxElLXinC4xdGqgGqsa7jX4pWi36vm842qN8-7bp1mmJ1RHC7D6drE418WmBX1tkqZwh_PcLpgOR25-LbT6FOwZNkVJoHo9bW2Jp4YUQvbNUZa0hZcZEcn2pULUgC9XfXspckou16yQYM6p8b3a572emJ-fejbqaby7WMtmuiiwh1J14mb1S5chrNL3XTQXA',
    imageAlt: 'Same-day junk pickup crew loading trailer',
    quoteOption: 'Single item',
    includedItems: [
      'Urgent move-out & closing day hauls',
      'Curbside single-item & pile pickups',
      'Last-minute furniture & appliance removal',
      'Direct arrival texts from the crew',
    ],
    turnaround: 'Often picked up within 24 hours',
  },
  {
    id: 'trailer',
    title: 'Trailer Rentals',
    shortDescription: 'Driveway-friendly dump trailers dropped off and picked up on your schedule.',
    fullDescription:
      'Prefer to load at your own pace? We deliver heavy-duty, driveway-safe dump trailers right to your property for weekend or multi-day projects, then haul everything away when you finish.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA96Sw7iYxoUSYDMhQNJUYdLsJNt48x6_eZMJGPlPFU-0GYBKXevlRGMfoqFb_y6MCdaSWschs0UX2_6ZC4tSZpGgX9_xM1GwJdaYMAH7AWZA0LLDOZl7cZUZqugzWWKcZi-qUq8BJOsP7bQko1xESuAEg3t3jJXaD5uBPOjds13FJBeFuuYxIcHdPUyWquwqzDU8abk3SaxYT2A_AguEXFwBq-9ahis-mVgGKipOAqx-aLEDDUhMwqkJM',
    imageAlt: 'Heavy-duty black dump trailer rental in driveway',
    quoteOption: 'Trailer rental',
    includedItems: [
      'Driveway-friendly rubber-tire dump trailers',
      'Weekend or multi-day rental windows',
      'Drop-off, pickup & disposal included',
      'Ideal for DIY remodels & yard cleanups',
    ],
    turnaround: 'Delivered straight to your driveway',
  },
  {
    id: 'equipment',
    title: 'Equipment Work',
    shortDescription: 'Skid steer loading, brush clearing, shed tear-downs, and heavy hauls.',
    fullDescription:
      'When the job is too heavy for hand loading alone, we bring the machinery. From skid steer loading and storm brush clearing to full shed and deck tear-downs, we knock it out in one shot.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxx6S29dK7UUjtgLuAs-Jj6l4jfAVt8ncIJaOEtEbR7qq8LNr8eKiRGPZ426-buRSMtkgpnfIReRn7SbfuV35Bzhx5hlcb-eRMsmGXJ21jD8YGRCzfo4YWitMS2RhvKc8vBwGGGUOhqyzZYgPG5lzHW8W89PmI-AbZNBwrOc4hADnXTp0rrBDnkhi58eA-MPfCSC71T5hl0iBAmZ6K4gAiguqa1-uj9FCuHqxuckBDTjE8ri39dKX2pJZOTQ',
    imageAlt: 'Skid steer equipment work clearing heavy debris',
    quoteOption: 'Equipment work',
    includedItems: [
      'Skid steer loading for heavy debris piles',
      'Storm brush, limbs & lot clearing',
      'Shed, playset & deck demolition',
      'Heavy-duty dump trailer haul-away',
    ],
    turnaround: 'On-site evaluation & upfront project pricing',
  },
];

export interface RecentJob {
  id: string;
  title: string;
  city: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  details: string;
  serviceType: QuoteServiceOption;
  scaleClass?: string;
}

export const RECENT_JOBS: RecentJob[] = [
  {
    id: 'job-bentonville',
    title: 'Shed & workshop cleanout',
    city: 'Bentonville',
    caption: 'Shed & workshop cleanout • Bentonville',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDbeis06-oK1FbWtsR8Mc94LBAdI61XGKM3X25cg4DolsWRqhF45Zf03VQ9OP_4QThrAwL1LSxky4VCrj89aPHtP4BHKqqJOz7NtUThywoQvWe37mxOPuNINUxDXxVpyF9VczGTdr6I-sr1cKyWhWW3Xh8rwGeRQ7wgz0PwcMiEnz4OZJ46n5TgrxFifdFGMcFxfTyJsiCkNyr88L7C4nvJIGFEZkmIOm9ebWVd92QU2R1-XNNNWyChXHE',
    imageAlt: 'Shed and workshop cleanout filled with scrap lumber and boxes',
    details: 'Cleared years of scrap lumber, old tools, and packed storage boxes from a residential workshop in Bentonville.',
    serviceType: 'Full cleanout',
    scaleClass: 'scale-105 group-hover:scale-110',
  },
  {
    id: 'job-rogers',
    title: 'Yard debris & junk haul',
    city: 'Rogers',
    caption: 'Yard debris & junk haul • Rogers',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB5mRibVRiPDqc4AlHtUy8zPu2zMEV_jusfefYtiuXQx1dCWlaFGVhzpmEQRXeoiR4u-wm-LovMttVZp7IMvj8aHgEU7yMdthRkvVJnbZrOS7XVNRdzgp5J1XeVqQiRC6gFoZjjlUAz-6bJyuyZP4sKrFd3uIjU7xxTsVIuggVhgrmcZ3tIW6cestyMeYIzDK1OZ77XGh48eq_z3PlOZS2H192oiwRGFcWpy521u5urPJ1lBGqdj3QIPQ1F',
    imageAlt: 'Dump trailer loaded with tree branches, ceiling fans, and patio furniture',
    details: 'Full dump trailer loaded with trimmed tree branches, old ceiling fans, and worn patio furniture in Rogers.',
    serviceType: 'Full cleanout',
  },
  {
    id: 'job-fayetteville',
    title: 'Furniture & cleanout haul',
    city: 'Fayetteville',
    caption: 'Furniture & cleanout haul • Fayetteville',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD2f-Rc5Vheng1l1QSaBvYILt8O7h9BmCaQ8VdNNWDdThVCprOco3ea_X9lGQsjM31TK0PJb49dXnU6SC3vf3Ct2BYnE86LyZ0SwCLqRZTP1BMhsVSe_aXUJOkXQbWeIm7lwzJArjMfN1qjIYCJwl5tfNBRWFHZWBf5TfoyMwNRIx3Kfnqvoy8tigfb1_UeEXSUynaVT7ywGO3a_9ucqc0MTR9K_HtrUMskNB7zcidBW1xza_1aqNEL5PA',
    imageAlt: 'Trailer loaded with sectional sofa, storage bins, and household items',
    details: 'Sectional sofa, bulky storage bins, and household clutter hauled cleanly in a single trip from Fayetteville.',
    serviceType: 'Single item',
  },
  {
    id: 'job-bellavista',
    title: 'Remodel debris & doors',
    city: 'Bella Vista',
    caption: 'Remodel debris & doors • Bella Vista',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBcinNnCDfEqGtWpicm8-VQG9DJazgukkw__VEtZAgBnuExQKXMHwzZex9PkBLk6R-fZpmGHZxJFRCNwuWGkF9Tu_Tjn8lB5-aBZIeVd9Bn7g7bSwg3aFcW5EaMDWvAK1ETriEnbVqZrGPpDfRcNzC19LEu6lPdqEAyQDVdnHg1Gx7pi6RIyMhexPM6SKHs3RWtU1HMp7h2p1kK0IU3xDlQ6Rbyu8VRwn_SzjFi_E0kfuljmVzmCmPfSRJ9',
    imageAlt: 'Stacked old doors, plywood, and metal shelving ready for haul away',
    details: 'Stacked interior doors, plywood sheets, and heavy metal shelving removed from a Bella Vista renovation.',
    serviceType: 'Construction debris',
  },
];

export interface ReviewItem {
  id: string;
  initial: string;
  name: string;
  rating: number;
  text: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    initial: 'M',
    name: 'Maxwell Shaffer',
    rating: 5,
    text: 'Cole did a terrific job removing three old couches from my apartment. He arrived on time, worked efficiently, and handled everything very professionally. I\'d highly recommend his services.',
  },
  {
    id: 'rev-2',
    initial: 'M',
    name: 'Matt Ortega',
    rating: 5,
    text: 'They were quick to start the clean-out job I needed done, and did a fantastic job!',
  },
  {
    id: 'rev-3',
    initial: 'S',
    name: 'Shepherd Koenigseder',
    rating: 5,
    text: 'Cole removed everything I needed in a timely and straightforward manner with good pricing. I will be using again',
  },
  {
    id: 'rev-4',
    initial: 'A',
    name: 'Annette Jensen',
    rating: 5,
    text: 'Very good service! On time and excellent at communicating arrival. Left our place very clean. And the guys are super friendly:) Would use them again!',
  },
  {
    id: 'rev-5',
    initial: 'M',
    name: 'Melissa Sisemore',
    rating: 5,
    text: 'Showed up right on time and did a fantastic job cleaning out our junk on side of house. Would totally recommend them and will tell everyone I know about there company!',
  },
  {
    id: 'rev-6',
    initial: 'D',
    name: 'Dylan Neuenswander',
    rating: 5,
    text: 'Great help! On time for our appointment with reasonable pricing and they made it quick and easy! They also were very accommodating with adding a few extra items that we found last minute.',
  },
  {
    id: 'rev-7',
    initial: 'S',
    name: 'Sara Huneycutt',
    rating: 5,
    text: 'Highly recommend these guys! Max and Xander were on time, efficient, hard working, and professional. Loaded up deck boards and junk in about an hour. Looks great! Thank you Precision Junk Removal!',
  },
  {
    id: 'rev-8',
    initial: 'D',
    name: 'Dani Shamburger',
    rating: 5,
    text: 'We were in a pinch and needed the garage cleaned out with 2 days notice. The guys showed up, did the work and was out within 30 mins!! Highly recommend!!',
  },
  {
    id: 'rev-9',
    initial: 'R',
    name: 'Rhonda Yi',
    rating: 5,
    text: 'Fast and efficient - Xander and Max were so kind! Those two guys Tetris the items in the truck like they have done this a few times! Highly recommend their service and priced just right.',
  },
  {
    id: 'rev-10',
    initial: 'A',
    name: 'Andrew Mull',
    rating: 5,
    text: 'Did a great job. True hard workers… quoted and picked up in less than 24 hours. Priced very reasonable and well worth it.',
  },
  {
    id: 'rev-11',
    initial: 'G',
    name: 'Gary Winters',
    rating: 5,
    text: 'Customer service was outstanding. Everything was explained in great detail. Quality of work was exceptional. I recommend this company to any needing removal services. Keep up the great work!!!!',
  },
  {
    id: 'rev-12',
    initial: 'L',
    name: 'Lorraine Stomski',
    rating: 5,
    text: 'EXCEPTIONAL service from Max and Xander. Had to disassemble my treadmill, get it down the stairs! Took away another piece of gym equipment and did it all expeditiously. HIGHLY RECOMMEND!!!! Great service, kind men, and they got the job done.',
  },
  {
    id: 'rev-13',
    initial: 'K',
    name: 'KennyLRush',
    rating: 5,
    text: 'Had PJR out to get rid of an old deck. They did a great job and took every scrap. I would definitely use them again and recommend to friends.',
  },
  {
    id: 'rev-14',
    initial: 'S',
    name: 'Stephanie Laney',
    rating: 5,
    text: 'These guys were great to work with. They communicated very well, they’re kind and worked quickly to schedule us and in the process of loading and taking all that junk off. We will definitely use again!',
  },
  {
    id: 'rev-15',
    initial: 'S',
    name: 'Sarah McGrath',
    rating: 5,
    text: 'Cole and his guys did a great job! Got everything and very respectful. Also, they were able to assist right away for my parents 30 year build up around the house. Great company!!',
  },
  {
    id: 'rev-16',
    initial: 'A',
    name: 'Avery Donson',
    rating: 5,
    text: 'Cole and associate picked up a washer and dryer for removal. He was quick to reply, gave fair pricing, and got the job done quick. I would recommend and will use again!',
  },
];

export interface ServiceCity {
  name: string;
  county: 'Benton County' | 'Washington County';
  note: string;
}

export const SERVICE_CITIES: ServiceCity[] = [
  { name: 'Bentonville', county: 'Benton County', note: 'Daily routes & same-day slots available' },
  { name: 'Rogers', county: 'Benton County', note: 'Full residential, commercial & trailer drop-off' },
  { name: 'Bella Vista', county: 'Benton County', note: 'Driveway-safe trailers & remodel hauls' },
  { name: 'Centerton', county: 'Benton County', note: 'New build debris & garage cleanouts' },
  { name: 'Springdale', county: 'Washington County', note: 'Warehouse, shop & residential hauling' },
  { name: 'Fayetteville', county: 'Washington County', note: 'Apartment move-outs & furniture pickups' },
  { name: 'Lowell', county: 'Benton County', note: 'Quick corridor dispatch off I-49' },
  { name: 'Siloam Springs', county: 'Benton County', note: 'Scheduled cleanouts & equipment work' },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '1',
    title: '1. Send a photo or call.',
    description:
      'Upload a picture in our quote form or call (479) 348-0926 to tell us what you need gone.',
  },
  {
    number: '2',
    title: '2. Get an upfront price.',
    description:
      'We give you a clear, straightforward price before we touch a single item. No surprises.',
  },
  {
    number: '3',
    title: '3. We haul it away.',
    description:
      'We show up on time, load everything up, sweep the area clean, and haul it all away.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cost',
    question: 'How much does junk removal cost?',
    answer:
      'Pricing depends on how much space your items take up in our trailer and the type of material. Send us a photo or call (479) 348-0926 and we will give you an upfront price before we start loading.',
  },
  {
    id: 'areas',
    question: 'What areas do you serve?',
    answer:
      'We serve all of Northwest Arkansas including Bentonville, Rogers, Bella Vista, Centerton, Springdale, Fayetteville, Lowell, and Siloam Springs.',
  },
  {
    id: 'items',
    question: 'What items do you take?',
    answer:
      'We haul furniture, mattresses, appliances, yard debris, scrap metal, construction materials, commercial fixtures, and full estate or garage cleanouts. Call if you have a specific item you want to confirm.',
  },
  {
    id: 'sameday',
    question: 'Do you offer same-day service?',
    answer:
      'Yes. We offer same-day and next-day pickups across Northwest Arkansas whenever trucks are available. Call early for the fastest slot.',
  },
  {
    id: 'trailer',
    question: 'Can I rent a trailer?',
    answer:
      'Yes. We drop off heavy-duty dump trailers right in your driveway for weekend or multi-day projects, and haul them away when you are finished loading.',
  },
];
