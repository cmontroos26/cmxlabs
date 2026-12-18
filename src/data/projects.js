/**
 * CMX Labs — Portfolio Data
 *
 * This is the single source of truth for all projects.
 * To add a new project: copy one of the objects below, give it a unique `slug`,
 * and set `status: 'published'` when ready to go live.
 *
 * status: 'published' | 'draft'   — drafts are never rendered on the site
 * featured: true                  — shows the project in the homepage Featured Work section
 */

export const projects = [
  {
    id: 'court-radar',
    slug: 'court-radar',
    name: 'Court-Radar',
    clientName: 'Court Radar',
    tagline: 'Find and book padel courts across Curaçao.',
    shortDesc:
      'A padel court aggregator for Curaçao bringing all 6 clubs and 25+ courts into one platform, with real-time availability, one-tap booking, and a Find Players feature.',
    category: 'SaaS Platform',
    filterCategory: 'saas',
    industry: 'Sports Technology',
    type: 'Web Platform',
    role: 'Design & Full-Stack Development',
    year: 2026,
    status: 'published',
    featured: true,
    liveUrl: 'https://court-radar.app',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Sports Tech', 'Padel', 'SaaS', 'Booking'],
    services: [
      'Product Strategy',
      'UI/UX Design',
      'Full-Stack Development',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    thumbnail: '/assets/courtradar-desktop.webp',
    desktopScreenshots: ['/assets/courtradar-desktop.webp'],
    mobileScreenshots: ['/assets/courtradar-mobile.webp'],
    description: `Court-Radar is a padel court aggregator built for Curaçao. All 6 clubs, 25+ courts, live availability in one place. Players no longer have to juggle multiple club apps to find an open slot. CourtRadar pulls real-time court data across every partnered club, updated every 10 minutes, and lets players book with one tap using their existing club account. It works alongside club apps, not instead of them.`,
    challenge: `Padel is one of the fastest-growing sports in Curaçao, but the booking experience was completely fragmented. Each club had its own app, its own schedule, and no visibility into what the others were doing. Players wanting to book a court had to check multiple platforms, often finding out a court was taken only after making the trip. And there was no way to find other players to play with.`,
    solution: `We built a unified aggregator that brings every padel club in Curaçao into a single platform. Real-time availability is synced across all 6 clubs so players always see accurate court slots. One-tap booking links to their existing club account with no extra fees. A Find Players feature lets the community connect, match by skill level, and message directly in-app. No download required: CourtRadar is a Progressive Web App that runs entirely in the browser.`,
    features: [
      'Real-time court availability across 6 clubs, updated every 10 minutes',
      'One-tap booking via existing club account, no third-party fees',
      'Find Players with skill matching and in-app direct messaging',
      'Smart filtering by duration, court type, and club',
      'Location-based court recommendations',
      'Events section for club and community events',
      'Progressive Web App (PWA), no download required',
    ],
    results: null,
    seo: {
      title: 'Court-Radar — Padel Court Booking Platform | CMX Labs Work',
      description:
        'How CMX Labs designed and built Court-Radar: a padel court aggregator for Curaçao bringing 6 clubs and 25+ courts into one real-time booking platform.',
    },
  },

  {
    id: 'hilltop-villa',
    slug: 'hilltop-villa',
    name: 'Hilltop Villa Curaçao',
    tagline: 'Premium vacation rental website with direct booking.',
    shortDesc:
      'A modern hospitality website for a luxury vacation rental property in Curaçao, designed to attract international guests and drive direct bookings.',
    category: 'Business Website',
    filterCategory: 'website',
    industry: 'Hospitality & Travel',
    type: 'Booking Website',
    role: 'Design & Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://hilltopvillacuracao.traha.app/',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Hospitality', 'Booking', 'Website', 'Tourism'],
    services: ['UI/UX Design', 'Web Development', 'Booking Integration'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/hilltop-desktop.webp',
    desktopScreenshots: ['/assets/hilltop-desktop.webp'],
    mobileScreenshots: ['/assets/hilltop-desktop-mobile.webp'],
    description: `Hilltop Villa Curaçao is a premium vacation rental property that needed a digital presence matching the quality and experience of the property itself. We built a modern, conversion-focused website that showcases the villa beautifully and drives direct bookings, reducing dependence on third-party platforms.`,
    challenge: `The property was relying entirely on platforms like Airbnb and Booking.com, giving them limited control over their brand, pricing, and guest relationships. They needed a professional direct-booking website that reflected the premium nature of the property.`,
    solution: `We created an immersive, visually-led website with full-screen imagery, a clear showcase of amenities and experiences, and a streamlined direct booking flow. The design communicates the premium hospitality experience from the first scroll.`,
    features: [
      'Premium visual design with full-screen photography',
      'Direct booking functionality',
      'Property amenities and features showcase',
      'Location guide and nearby activities',
      'Gallery and virtual tour section',
      'Mobile-first responsive design',
    ],
    results: null,
    seo: {
      title: 'Hilltop Villa Curaçao — Hospitality Website | CMX Labs Work',
      description:
        'How CMX Labs built a premium direct-booking website for Hilltop Villa Curaçao to attract international guests.',
    },
  },

  {
    id: 'hair-by-jessica',
    slug: 'hair-by-jessica',
    name: 'Hair by Jessica',
    tagline: 'Boutique salon website with an editorial luxury aesthetic.',
    shortDesc:
      'A modern salon and beauty studio website for a Curaçao-based hairstylist, designed with a boutique editorial feel.',
    category: 'Business Website',
    filterCategory: 'website',
    industry: 'Beauty & Lifestyle',
    type: 'Business Website',
    role: 'Design & Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://hairbyjessica.traha.app/',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Beauty', 'Lifestyle', 'Branding', 'Website'],
    services: ['Brand Design', 'UI/UX Design', 'Web Development'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/hairbyjessica-desktop.webp',
    desktopScreenshots: ['/assets/hairbyjessica-desktop.jpg'],
    mobileScreenshots: ['/assets/hairbyjessica-mobile.jpg'],
    description: `Hair by Jessica needed a digital presence that reflected the craft, care, and premium nature of their salon experience. We designed a website with a strong editorial aesthetic: sophisticated typography, an elegant color palette, and a layout that lets the work speak for itself.`,
    challenge: `The salon had no website and relied entirely on social media and word-of-mouth for new clients. They needed a professional online presence that communicated quality, showcased their work, and made it easy for potential clients to book an appointment.`,
    solution: `We designed an editorial-inspired website with strong visual hierarchy, a curated portfolio section, and clear service and booking information. The design aesthetic was crafted specifically to attract the right clientele and reflect the salon's premium positioning.`,
    features: [
      'Editorial luxury design aesthetic',
      'Services showcase and pricing information',
      'Portfolio and gallery section',
      'Appointment booking call-to-action',
      'Brand story and about section',
      'Mobile-optimized experience',
    ],
    results: null,
    seo: {
      title: 'Hair by Jessica — Salon Website | CMX Labs Work',
      description:
        'How CMX Labs designed and built the Hair by Jessica salon website with a boutique editorial aesthetic.',
    },
  },

  {
    id: 'studio-faar',
    slug: 'studio-faar',
    name: 'Studio Faar',
    tagline: 'Premium beauty studio website with online booking.',
    shortDesc:
      'A luxury beauty studio website for Studio Faar in Curaçao, covering permanent make-up, nails, and academy services with a warm, editorial aesthetic.',
    category: 'Business Website',
    filterCategory: 'website',
    industry: 'Beauty & Lifestyle',
    type: 'Business Website',
    role: 'Design & Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://studiofaar.traha.app/',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Beauty', 'Lifestyle', 'Booking', 'Website'],
    services: ['UI/UX Design', 'Web Development', 'Booking Integration'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/studiofaar-desktop.webp',
    desktopScreenshots: ['/assets/studiofaar-desktop.webp'],
    mobileScreenshots: ['/assets/studiofaar-mobile.webp'],
    description: `Studio Faar is a premium beauty studio in Curaçao offering permanent make-up, nail services, and a professional beauty academy. We built a sophisticated, editorial website that reflects the studio's luxury positioning and makes it easy for clients to explore services and book appointments online.`,
    challenge: `Studio Faar needed a digital presence that matched the premium quality of their services and communicated trust to new clients. The site had to cover multiple service lines clearly while maintaining a cohesive, high-end brand experience.`,
    solution: `We designed a warm, editorial website with full-screen imagery, clear service pages, and a straightforward booking flow. The visual identity balances elegance with approachability, reflecting the Studio Faar brand across every touchpoint.`,
    features: [
      'Luxury editorial design with full-screen photography',
      'Dedicated pages per service category',
      'Online booking integration',
      'Academy and training section',
      'Before and after results gallery',
      'Mobile-first responsive design',
    ],
    results: null,
    seo: {
      title: 'Studio Faar — Beauty Studio Website | CMX Labs Work',
      description:
        'How CMX Labs designed and built the Studio Faar website for a premium beauty studio in Curaçao offering permanent make-up, nails, and academy services.',
    },
  },

  {
    id: 'rdl-photography',
    slug: 'rdl-photography',
    name: 'RDL Photography',
    tagline: 'Portfolio website for a Curaçao-based photographer.',
    shortDesc:
      'A dark, editorial portfolio website for RDL Photography, showcasing events, portraits, and sports photography with a bold visual identity.',
    category: 'Business Website',
    filterCategory: 'website',
    industry: 'Photography & Creative',
    type: 'Portfolio Website',
    role: 'Design & Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://rdlphotography.traha.app/',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Photography', 'Portfolio', 'Creative', 'Website'],
    services: ['UI/UX Design', 'Web Development', 'Brand Identity'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/rdl-desktop.webp',
    desktopScreenshots: ['/assets/rdl-desktop.webp'],
    mobileScreenshots: ['/assets/rdl-mobile.webp'],
    description: `RDL Photography, the work of Roellouisa, is a Curaçao-based photographer specializing in events, portraits, and sports. The site's guiding philosophy: "Every frame tells the truth." We designed and built a bold, editorial portfolio website that puts the photography front and center, with a dark aesthetic and immersive full-screen layouts that let the work speak for itself.`,
    challenge: `Roellouisa needed a professional online presence that matched the quality and style of their work. The site had to feel premium, load fast with large images, and make it easy for potential clients to explore the portfolio and book a session, without relying on Instagram alone.`,
    solution: `We created a dark, full-bleed portfolio website with a strong typographic identity and a clean layout that keeps the focus on the photography. The site is designed to convert visitors into bookings, with clear calls to action, client testimonials, and a seamless browsing experience across all devices.`,
    features: [
      'Bold editorial design with full-screen photography',
      'Portfolio gallery organized by category (Events, Portraits, Sports)',
      'Client testimonials section',
      'Session booking call-to-action',
      'Services and pricing showcase',
      'About and story section',
      'Mobile-first responsive design',
    ],
    results: null,
    seo: {
      title: 'RDL Photography — Portfolio Website | CMX Labs Work',
      description:
        'How CMX Labs designed and built the RDL Photography portfolio website with a bold editorial aesthetic for a Curaçao-based photographer.',
    },
  },

  {
    id: 'bob-esprit-gym',
    slug: 'bob-esprit-gym',
    name: 'Bob Esprit Gym',
    tagline: 'Real gym. Real strength. A fitness brand built to convert.',
    shortDesc:
      'A bold fitness website for Bob Esprit Gym in Curaçao, designed to showcase memberships, personal training, and drive sign-ups.',
    category: 'Business Website',
    filterCategory: 'website',
    industry: 'Health & Fitness',
    type: 'Business Website',
    role: 'Design & Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://bobespritgym.traha.app',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Fitness', 'Gym', 'Health', 'Website'],
    services: ['UI/UX Design', 'Web Development', 'Brand Identity'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/bobesprit-desktop.webp',
    desktopScreenshots: ['/assets/bobesprit-desktop.webp'],
    mobileScreenshots: ['/assets/bobesprit-mobile.webp'],
    description: `Bob Esprit Gym needed a digital presence as strong as the brand itself. We built a bold, high-energy fitness website that communicates the gym's identity, showcases its membership options and personal training services, and makes it easy for new members to get started.`,
    challenge: `The gym had no professional website and was relying on social media to attract new members. They needed a site that matched their no-nonsense, results-driven identity and made it effortless for potential members to explore offerings and take action.`,
    solution: `We designed a bold, dark-toned website with strong typography and an energetic layout that reflects the Bob Esprit Gym brand. Clear membership tiers, a personal training section, and prominent calls to action guide visitors toward signing up.`,
    features: [
      'Bold fitness-focused design with strong visual identity',
      'Membership plans and pricing showcase',
      'Personal training services section',
      'Facility and equipment highlights',
      'Sign-up call-to-action throughout',
      'Mobile-first responsive design',
    ],
    results: null,
    seo: {
      title: 'Bob Esprit Gym — Fitness Website | CMX Labs Work',
      description:
        'How CMX Labs designed and built the Bob Esprit Gym website to showcase memberships, personal training, and drive new member sign-ups.',
    },
  },

  {
    id: 'budget-fleet',
    slug: 'budget-fleet',
    name: 'Budget Fleet',
    tagline: 'Fleet management platform for Budget Car Rental Curaçao.',
    shortDesc:
      'A secure, role-based admin platform for Budget Car Rental in Curaçao, giving fleet managers a centralized dashboard to oversee vehicle operations.',
    category: 'Web Application',
    filterCategory: 'saas',
    industry: 'Automotive & Car Rental',
    type: 'Admin Dashboard',
    role: 'Design & Full-Stack Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://budgetfleet.traha.app/admin',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Fleet Management', 'Admin Dashboard', 'Automotive', 'SaaS'],
    services: ['UI/UX Design', 'Full-Stack Development', 'Auth & Access Control'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/budgetfleet-desktop.webp',
    desktopScreenshots: ['/assets/budgetfleet-desktop.webp'],
    mobileScreenshots: ['/assets/budgetfleet-mobile.webp'],
    description: `Budget Fleet is a custom fleet management platform built for Budget Car Rental, covering their operations across Curaçao and Bonaire. It gives fleet administrators a real-time overview of their entire vehicle pool: 291 cars across 6 locations, with status tracking for availability, rentals, out-of-service vehicles, and inter-island transfers, all in one clean, purpose-built dashboard.`,
    challenge: `Budget Car Rental was managing a large multi-location, multi-island fleet without a dedicated internal tool, relying on manual tracking and fragmented communication between locations. They needed a centralized platform that gave the right people real-time visibility into every vehicle, without the cost or bloat of off-the-shelf enterprise software.`,
    solution: `We designed and built a tailored admin dashboard that surfaces the data fleet managers actually need: total fleet counts, per-location breakdowns, status filters (available, rented, out of service, in transit), and a transfers view for inter-island vehicle movement. Role-based access and a secure sign-in flow keep operations tight, while the PWA setup means staff can use it on any device.`,
    features: [
      'Real-time fleet overview across Curaçao and Bonaire',
      'Per-location breakdown: Main, Airport, Avila, Jan Thiel, Tui Blue, Garage',
      'Vehicle status tracking: Available, Rented, Out of Service, In Transit',
      'Inter-island transfers management',
      'Role-based access control with staff and archive views',
      'Secure admin sign-in with access request flow',
      'Progressive Web App (PWA), installable on desktop and mobile',
    ],
    results: null,
    seo: {
      title: 'Budget Fleet — Fleet Management Platform | CMX Labs Work',
      description:
        'How CMX Labs designed and built Budget Fleet: a custom admin dashboard for Budget Car Rental Curaçao to manage their vehicle fleet.',
    },
  },

  {
    id: 'mivo',
    slug: 'mivo',
    name: 'Mivo',
    tagline: 'Your money, made simple.',
    shortDesc:
      'A financial management platform for Caribbean small business owners to send invoices, track expenses, and stay on top of taxes without needing a finance degree.',
    category: 'SaaS Platform',
    filterCategory: 'saas',
    industry: 'FinTech',
    type: 'Web Platform',
    role: 'Design & Full-Stack Development',
    year: 2026,
    status: 'published',
    featured: true,
    liveUrl: 'https://mivo.traha.app',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['FinTech', 'SaaS', 'Invoicing', 'Caribbean'],
    services: ['Product Strategy', 'UI/UX Design', 'Full-Stack Development'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/mivo-desktop.webp',
    desktopScreenshots: ['/assets/mivo-desktop.webp'],
    mobileScreenshots: ['/assets/mivo-mobile.webp'],
    description: `Mivo is a financial management platform built for small business owners in the Caribbean. The pitch is simple: send professional invoices, track expenses, and stay on top of taxes without needing a finance degree. Free to use, with setup in under 60 seconds, and built specifically for local currencies including XCG, AWG, and USD.`,
    challenge: `Small business owners in the Caribbean had no tool that actually fit their reality. Generic global platforms ignored local currencies, buried simple tasks under accounting jargon, and charged monthly fees that made no sense for small operations. Most owners were still running their finances through spreadsheets, WhatsApp, and guesswork.`,
    solution: `We designed and built Mivo as a focused, opinionated platform that covers the three things every small business owner actually needs: invoicing, expense tracking, and tax reports. No unnecessary complexity, no subscriptions. Caribbean-first from day one, with multi-currency support and tax report formats built for the local market.`,
    features: [
      'Professional invoice creation with automated PDF generation',
      'Payment tracking and due date management',
      'Business expense logging and director loan tracking',
      'OB tax report and profit and loss (P&L) generation',
      'Zero-based budgeting linked to business operations',
      'Salary tracking, savings goals, and investment monitoring',
      'Multi-currency support: XCG, AWG, USD',
      'Free forever, setup in under 60 seconds',
    ],
    results: null,
    seo: {
      title: 'Mivo — Financial Management Platform | CMX Labs Work',
      description:
        'How CMX Labs designed and built Mivo: a free financial management platform for Caribbean small business owners covering invoicing, expenses, and tax reports.',
    },
  },

  {
    id: 'bake-by-c',
    slug: 'bake-by-c',
    name: 'BakeByC',
    tagline: 'Handmade baked goods, made to share.',
    shortDesc:
      'An elegant e-commerce website for BakeByC, a Curaçao-based home bakery offering cakes, cookies, pastries, and cheesecakes for personal and corporate orders.',
    category: 'Business Website',
    filterCategory: 'website',
    industry: 'Food & Lifestyle',
    type: 'E-commerce Website',
    role: 'Design & Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://bakebyc.traha.app',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Food', 'E-commerce', 'Lifestyle', 'Website'],
    services: ['UI/UX Design', 'Web Development', 'E-commerce'],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    thumbnail: '/assets/bakebyc-desktop.webp',
    desktopScreenshots: ['/assets/bakebyc-desktop.webp'],
    mobileScreenshots: ['/assets/bakebyc-mobile.webp'],
    description: `BakeByC is a Curaçao-based home bakery built on a simple belief: "Gebakken met zorg. Gemaakt om te delen." Baked with care. Made to share. The range covers cakes, cookies, pastries, and cheesecakes, sold to individuals and businesses across the island. We built an elegant e-commerce website that matches the warmth and quality of every product coming out of that kitchen.`,
    challenge: `BakeByC had a loyal following on Instagram but no online home to send customers to. They needed a website that communicated the care and quality behind every product, made it easy to browse and order online, and opened a clear channel for corporate catering clients to get in touch.`,
    solution: `We designed a minimalist, editorial website with a warm and inviting aesthetic. Full-screen food photography, elegant serif typography, and a soft color palette make every product feel premium. A clean online shop, a dedicated corporate section, and a simple contact flow make it easy for any customer to take the next step.`,
    features: [
      'Online shop with product categories: Cakes, Cookies, Pastries, Cheesecakes',
      'Corporate and B2B catering section',
      'Custom order and quote request flow',
      'Full-screen food photography throughout',
      'Brand story section',
      'Mobile-first responsive design',
    ],
    results: null,
    seo: {
      title: 'BakeByC — Bakery E-commerce Website | CMX Labs Work',
      description:
        'How CMX Labs designed and built the BakeByC website: an elegant e-commerce platform for a Curaçao home bakery specializing in handmade cakes, cookies, and pastries.',
    },
  },

  {
    id: 'xiara-journey',
    slug: 'xiara-journey',
    name: 'Xiara Journey',
    tagline: 'A fundraising campaign platform built to inspire action.',
    shortDesc:
      'A campaign website for a nine-year-old artistic gymnast from Curaçao, rallying support for her 2027 international competitive season.',
    category: 'Campaign Platform',
    filterCategory: 'website',
    industry: 'Fundraising & Social Impact',
    type: 'Campaign Website',
    role: 'Design & Development',
    year: 2026,
    status: 'published',
    featured: false,
    liveUrl: 'https://xiarajourney.traha.app/',
    appStoreUrl: null,
    playStoreUrl: null,
    tags: ['Fundraising', 'Campaign', 'Social Impact', 'Youth Sports'],
    services: ['UI/UX Design', 'Web Development', 'Donation Integration'],
    technologies: ['React', 'Next.js', 'Vercel'],
    thumbnail: '/assets/xiara-desktop.webp',
    desktopScreenshots: ['/assets/xiara-desktop.webp'],
    mobileScreenshots: ['/assets/xiara-mobile.webp'],
    description: `Xiara is a nine-year-old artistic gymnast from Willemstad, Curaçao: a double national champion, Copa de las Américas competitor, and Pan Am Gymnastics Federation development programme enrollee. Her 2027 season covers three international competitions and an elite training camp across Latin America. CMX Labs built her campaign platform to tell that story and rally the village behind it. As the site puts it: "Competing internationally takes more than talent. It takes a village."`,
    challenge: `The campaign needed to do more than ask for donations. It had to introduce Xiara's story to people who'd never heard of her, communicate the weight of competing internationally as a 9-year-old, and give potential sponsors genuine confidence in where their money goes. Generic third-party fundraising pages couldn't tell that story or build that trust.`,
    solution: `We built a focused campaign website centered on Xiara's journey: her achievements, her character, and what the 2027 season means for her. The site guides visitors from introduction through to contribution, using action photography, training videos, and transparent impact information to inspire giving.`,
    features: [
      'Campaign story and journey narrative',
      'Athletic achievements and competition history',
      'Action photography and training video integration',
      'Contribution and sponsorship information',
      'Impact transparency: breakdown of where funds go',
      'Social sharing and Instagram @xiarajourney integration',
      'Mobile-first responsive design',
    ],
    results: null,
    seo: {
      title: 'Xiara Journey — Fundraising Campaign | CMX Labs Work',
      description:
        'How CMX Labs built the Xiara Journey campaign platform for a Curaçao gymnast competing internationally, rallying community support for her 2027 season.',
    },
  },
];

/**
 * Utility: get only published projects
 */
export function getPublishedProjects() {
  return projects.filter((p) => p.status === 'published');
}

/**
 * Utility: get featured published projects (for homepage)
 */
export function getFeaturedProjects() {
  return projects.filter((p) => p.status === 'published' && p.featured);
}

/**
 * Utility: find a project by slug
 */
export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug && p.status === 'published');
}

/**
 * Utility: get adjacent projects for case study navigation
 */
export function getAdjacentProjects(slug) {
  const published = getPublishedProjects();
  const idx = published.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? published[idx - 1] : published[published.length - 1],
    next: idx < published.length - 1 ? published[idx + 1] : published[0],
  };
}
