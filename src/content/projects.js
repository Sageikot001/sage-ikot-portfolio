// Every project on the site. Images go in public/work.
//
// tier: 'featured' also plays on the monitor in the 3D scene, 'more' doesn't.
// did_title: heading for the `did` list when it isn't "What I built".

export const projects = [
  {
    slug: 'hometeams',
    name: 'HomeTeams',
    tier: 'featured',
    role: 'Forward deployed engineer, Benmore Tech',
    status: 'Live on the App Store',
    year: '2026',
    summary:
      'A care app for families and caregivers. A team shares tasks, medication, health records and chat, with an AI assistant called Coach.',
    problem:
      'Caring for a relative usually runs on scattered texts and one tired person. HomeTeams puts the whole team in one place, so it has to be right about who gets told what, and when.',
    did: [
      'Reworked push notification routing, so tapping an alert opens the right chat or task even when the app was closed.',
      'Built subscription management: the plans screen, credits for annual subscribers, and a grace period when a payment fails.',
      'Fixed chat start-up, team joining and team leaving, including a race condition in chat.',
      'Built admin access for the web dashboard: staff roles, Google sign-in, two-factor login and promo codes.',
      'Got the iOS app building on Xcode Cloud.',
    ],
    system: {
      app: ['Mobile app', 'React Native, English and Spanish'],
      api: ['API', 'Django REST, PostgreSQL, Redis'],
      services: ['Real-time chat', 'Push on iOS and Android', 'Subscriptions', 'Coach AI'],
    },
    stack: ['React Native', 'Django', 'PostgreSQL', 'Azure Communication Services', 'APNs', 'FCM', 'OpenAI'],
    image: '/work/hometeams-icon.webp',
    image_style: 'icon',
    image_bg: '#10113d',
    links: [{ label: 'View on the App Store', url: 'https://apps.apple.com/ng/app/hometeams/id6753592139' }],
  },
  {
    slug: 'route-ng',
    name: 'Route.ng',
    tier: 'featured',
    role: 'Sole developer and founder',
    status: 'Live',
    year: '2026',
    summary:
      'The platform behind a gift card trading business I have run since 2022. Partners log each card, managers review it, admins pay out.',
    problem:
      'For years the business ran by hand. It handled about 812 cards in one three-month stretch, and somebody had to check every one.',
    did: [
      'Designed three roles with their own dashboards, and database rules that stop each role seeing what it shouldn’t.',
      'Built two-step approval: a manager confirms a transaction before an admin can pay it.',
      'Built the Auto-Checker, which reads gift card emails and matches them against what partners logged.',
      'Added web push notifications for payouts, rate changes and team transfers.',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Row-level security', 'Firebase Cloud Messaging', 'Gmail API'],
    image: '/work/route-ng.webp',
    image_style: 'screen',
    links: [{ label: 'Visit Route.ng', url: 'https://route-ng.vercel.app' }],
  },
  {
    slug: 'brae100',
    name: 'Brae100',
    tier: 'featured',
    role: 'Forward deployed engineer, Benmore Tech',
    status: 'Delivered, not publicly released',
    year: '2026',
    summary:
      'A 100-day wellness programme in an app. An AI coach builds each person’s daily plan from their health, food and mindfulness goals.',
    problem:
      'A fixed plan can’t follow a person for 100 days. The coach needed to change the plan during a conversation, and the rest of the app had to follow.',
    did: [
      'Built the app from its first commit: sign-up, health and goals questions, tracking, progress, library and coach screens.',
      'Connected the coach to the plan, so a chat can change the day’s activities and the tracking screen updates.',
      'Built daily activity generation from each person’s answers.',
      'Let people send photos and documents to the coach.',
      'Built the notification system in the app and on the server.',
    ],
    system: {
      app: ['Mobile app', 'Expo, React Native, TypeScript'],
      api: ['API', 'Django REST'],
      services: ['Coach AI', 'Daily plan generator', 'Notifications', 'Resource library'],
    },
    stack: ['Expo', 'React Native', 'TypeScript', 'Django', 'OpenAI', 'Firebase'],
    image: '/work/brae100.webp',
    image_style: 'screen',
    gallery: {
      shape: 'phone',
      note: 'The app isn’t public, so these are its real screens with sample data.',
      items: [
        { src: '/work/brae100-welcome.webp', caption: 'Welcome' },
        { src: '/work/brae100-tracking.webp', caption: 'Today’s plan' },
        { src: '/work/brae100-coach.webp', caption: 'AI coach' },
        { src: '/work/brae100-progress.webp', caption: 'The 100-day climb' },
        { src: '/work/brae100-library.webp', caption: 'Resource library' },
      ],
    },
    links: [],
  },
  {
    slug: 'carepoint',
    name: 'CarePoint',
    tier: 'featured',
    role: 'Lead mobile developer, with a co-developer on the API',
    status: 'In development',
    year: '2026',
    summary:
      'One healthcare app for patients, doctors and pharmacies. Patients order medicine and book consultations, doctors prescribe, and pharmacies manage stock and orders.',
    problem:
      'Patients, doctors and pharmacies need the same records but do completely different jobs with them. The app had to give each one its own tools without becoming three separate products.',
    did: [
      'Built the React Native app and gave each account type its own home, menu and screens.',
      'Built the patient side: pharmacy search, consultations, medication schedules, wellness calculators, ambulance contacts and a wallet.',
      'Built the doctor side: patients, appointments, chat, records, prescriptions and earnings.',
      'Built the pharmacy side: stock, the prescription queue, orders and sales analytics.',
      'Moved the app from Expo 53 to 54, and linked sign-in to the hosted API.',
    ],
    system: {
      app: ['Mobile app', 'React Native, Expo'],
      api: ['API', 'Node.js, Express, MongoDB, Redis'],
      services: ['Records and prescriptions', 'Appointments', 'Pharmacy stock and orders', 'Payments'],
    },
    stack: ['React Native', 'Expo', 'Node.js', 'MongoDB', 'Paystack'],
    image: '/work/carepoint.webp',
    image_style: 'screen',
    gallery: {
      shape: 'phone',
      note: 'Real screens from the app, shown with sample data.',
      items: [
        { src: '/work/carepoint-welcome.webp', caption: 'Choose an account' },
        { src: '/work/carepoint-health.webp', caption: 'Patient: my health' },
        { src: '/work/carepoint-wellness.webp', caption: 'Patient: wellness' },
        { src: '/work/carepoint-patients.webp', caption: 'Doctor: patients' },
        { src: '/work/carepoint-rx.webp', caption: 'Doctor: prescriptions' },
        { src: '/work/carepoint-pharmacy.webp', caption: 'Pharmacy: home' },
      ],
    },
    links: [{ label: 'View the code', url: 'https://github.com/Sageikot001/PMS-mobile' }],
  },
  {
    slug: 'novba',
    name: 'Novba',
    tier: 'featured',
    role: 'Developer, with a co-developer',
    status: 'Live',
    year: '2026',
    summary:
      'Invoicing and pricing for freelancers. It suggests a rate, sends the invoice, chases the payment and gives each person a portfolio page.',
    problem:
      'Freelancers tend to guess their price and then wait to be paid. Novba handles both, and the portfolio page helps win the job in the first place.',
    did: [
      'Shaped more than 20 portfolio templates, each with its own way of showing a project, from a retro terminal to a gallery corridor.',
      'Kept every template’s case study view true to its own theme, from colours to motion.',
      'Extended invoicing to naira, Canadian and Australian dollars.',
      'Handle technical SEO for the site.',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'Stripe'],
    image: '/work/novba.webp',
    image_style: 'screen',
    links: [{ label: 'Visit Novba', url: 'https://usenovba.com' }],
  },
  {
    slug: 'anchor-appointments',
    name: 'Anchor Appointments',
    tier: 'featured',
    role: 'Designer and developer',
    status: 'Live',
    year: '2026',
    summary:
      'The website for an appointment-setting service for hearing clinics, with a calculator that shows an owner what empty slots cost.',
    problem:
      'A clinic owner needs to see their own numbers before a sales page means anything. The calculator had to be quick to use and honest about its assumptions.',
    did: [
      'Designed and built the site as one self-contained file with no framework, so it loads fast and can be hosted anywhere.',
      'Built the live revenue calculator: sale price, bookings, show-up rate and close rate update the result as you drag.',
      'Built the sample booking calendar and the step-by-step “How it works” page.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/work/anchor.webp',
    image_style: 'screen',
    links: [{ label: 'Visit the site', url: 'https://anchorappointments.com' }],
  },

  {
    slug: 'ai-cold-caller',
    name: 'AI cold-calling agent',
    tier: 'more',
    role: 'Developer',
    status: 'Working demo',
    year: '2026',
    summary:
      'A voice agent that calls a lead and holds the conversation. A second model reads the transcript, logs the outcome, books the appointment and respects do-not-call requests.',
    problem:
      'Voice agents are easy to demo and hard to trust. The useful part is what happens after the call: getting the outcome out of the conversation and into the calendar correctly.',
    did: [
      'Built the calling dashboard with leads, appointments and call logs.',
      'Connected a live voice agent that runs in the browser and saves the full transcript.',
      'Had a second model read each transcript and return structured data, checked against a schema before anything is saved.',
      'Booked the appointment automatically, and marked people who asked not to be called again.',
    ],
    stack: ['Next.js', 'ElevenLabs', 'Gemini', 'Supabase'],
    image: '/work/ai-caller.webp',
    links: [{ label: 'Open the demo', url: 'https://premura-cold-caller.vercel.app/' }],
  },
  {
    slug: 'lead-qualifier',
    name: 'AI lead qualifier',
    tier: 'more',
    role: 'Developer',
    status: 'Demo',
    year: '2026',
    summary:
      'A new lead in GoHighLevel goes through n8n to Claude, which scores it and drafts the reply. Anything below 75% confidence waits for a person.',
    problem:
      'A model that is wrong with confidence can annoy a good lead. Every risky step needed a check that a person could see.',
    did: [
      'Built a 25-step n8n workflow from the first webhook to the updated contact.',
      'Put rules before the model, so repeat leads are skipped and anyone who needs a person goes straight to one.',
      'Validated the model’s answer against a schema, with a separate path when it fails.',
      'Added a confidence gate: anything under 75% is tagged for a person instead of answered.',
    ],
    stack: ['n8n', 'Claude', 'GoHighLevel'],
    image: '/work/lead-qualifier.webp',
    links: [],
  },
  {
    slug: 'ag-hair-ventures',
    name: 'AG Hair Ventures',
    tier: 'more',
    role: 'Full-stack developer',
    status: 'Online',
    year: '2026',
    summary:
      'An online store for wigs and hair care, with retail and wholesale pricing, custom wig orders, Paystack checkout and an admin area.',
    problem:
      'The shop sells ready-made products, custom orders and wholesale, and each one is bought in a different way.',
    did: [
      'Built the storefront: shop, product pages, cart, wishlist and customer accounts.',
      'Connected Paystack, with each payment verified on the server before the order is confirmed.',
      'Built the custom wig request form.',
      'Built the admin area for products, orders, customers and the home page banner.',
    ],
    stack: ['Next.js', 'Supabase', 'Paystack'],
    image: '/work/ag-hair.webp',
    links: [{ label: 'Visit the store', url: 'https://aghairventures.com' }],
  },
  {
    slug: 'chulii',
    name: 'Chulii Integrated Services',
    tier: 'more',
    role: 'Designer and developer',
    status: 'Live preview',
    year: '2026',
    summary:
      'A website for a company that supplies building materials and cleans up after construction. Quote requests are written up and sent on WhatsApp.',
    did: [
      'Designed and built the home, services, supplies, cleaning and contact pages.',
      'Built the quote form to open WhatsApp with the message already written, once the business adds its number.',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    image: '/work/chulii.webp',
    gallery: {
      shape: 'desktop',
      items: [
        { src: '/work/chulii-services.webp', caption: 'Services' },
        { src: '/work/chulii-supplies.webp', caption: 'Building supplies' },
        { src: '/work/chulii-cleaning.webp', caption: 'Cleaning' },
      ],
    },
    links: [{ label: 'Visit the site', url: 'https://sage-ikot-portfolio.vercel.app/chulii/' }],
  },
  {
    slug: 'easybookr',
    name: 'EasyBookr',
    tier: 'more',
    role: 'Full-stack developer, for Jacques Africa',
    status: 'Built June to October 2025',
    year: '2025',
    summary:
      'Booking software for businesses that rent out spaces. A team manages rooms, prices and refunds, and the Social Atelier website reads its spaces and availability through the API.',
    problem:
      'A venue takes bookings from its own staff, from a shared link and from its website. All three have to agree on what is free, and the money has to follow each booking, refunds included.',
    did: [
      'Built spaces with hourly prices, opening times, photos, caution fees and rooms that are booked together.',
      'Built public booking links, so a customer can check free times and book without an account.',
      'Built an API with its own keys for client websites. It tells the Social Atelier site when a space changes, so the site only reloads what it needs.',
      'Built refunds through Paystack, from checking the bank account to tracking the transfer.',
      'Added team invites with admin, editor and viewer roles.',
    ],
    system: {
      app: ['Client websites', 'Social Atelier, public booking links'],
      api: ['API', 'Node.js, Express, MongoDB'],
      services: ['Paystack payments and refunds', 'Booking emails', 'Photo storage', 'Team roles'],
    },
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Paystack'],
    image: '/work/easybookr.webp',
    links: [{ label: 'See the EasyBookr site', url: 'https://easybookr-web.vercel.app' }],
  },
  {
    slug: 'easyfynd',
    name: 'EasyFynd',
    tier: 'more',
    role: 'Chief Sales Officer, business side',
    status: 'Live on web, iOS and Android',
    year: '2026',
    summary:
      'A platform for finding, booking, renting and buying property in Nigeria, with a website and mobile apps. I work on the business side: hotel partnerships, and what partners need from the product.',
    problem:
      'A booking platform is only as useful as the places on it. Hotels need a reason to list, and what they ask for has to reach the people building the product.',
    did_title: 'What I do',
    did: [
      'Lead partnerships with hotels, from the first call to closing the deal in person.',
      'Bring what partners ask for back to the product team.',
      'Help market the website and the mobile apps.',
    ],
    stack: ['Web', 'iOS', 'Android'],
    image: '/work/easyfynd.webp',
    links: [
      { label: 'Visit EasyFynd', url: 'https://easyfynd.com' },
      { label: 'App Store', url: 'https://apps.apple.com/us/app/easyfynd/id6743250887' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.easyfynd.easyfynd' },
    ],
  },
];
