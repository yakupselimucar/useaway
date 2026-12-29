import { site } from "@/config/site";
import { img } from "@/i18n/media";
import type { Dictionary } from "@/i18n/types";

/**
 * English copy.
 *
 * Rule: no unmeasured numbers, no made-up reviews, no made-up press.
 * The `value` section recalculates itself when `price.amount` changes.
 */
const n = site.name;
// Sold in Türkiye through Shopier, so the price shown matches what is charged.
const amount = 1499;
const price = "₺1,499";

export const en: Dictionary = {
  meta: {
    title: `${n} | Phone close, key away`,
    tagline: "Phone close. Key away.",
    description: `${n} is a small disc that locks the apps you choose when you tap your phone on it. To unlock them, you have to get up and come back to it. No subscription, no battery. iPhone and Android.`,
    ogLocale: "en_US",
  },
  language: { name: "English", short: "EN", switchLabel: "Choose language" },

  cta: { join: "Join the waitlist", joinShort: "Join the list", buy: "Buy now" },
  price: {
    amount,
    currency: "TRY",
    format: "₺{n}",
    current: price,
    launch: `Launch price ${price}`,
    after: "₺1,999 after launch",
  },
  clockSeparator: ":",
  numberLocale: "en-US",
  nav: [
    { label: "How it works", href: "#nasil-calisir" },
    { label: "Product", href: "#urun" },
    { label: "Who it’s for", href: "#kimler-icin" },
    { label: "Questions", href: "#sss" },
  ],

  ui: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainMenu: "Main menu",
    homeLabel: `${n} home`,
    skipToContent: "Skip to content",
  },

  hero: {
    near: "Phone close.",
    far: "Key away.",
    body: `Tap your phone on ${n} once and the apps you choose lock. To open them, you have to get up and come back to it.`,
    how: "How does it work?",
    note: `Launch price ${price}. No subscription. iPhone and Android.`,
    media: {
      ...img.hero,
      alt: `A terracotta ${n} on a concrete floor in front, a father playing with his daughter by the window far behind; his phone lies next to him`,
    },
  },

  night: {
    steps: [
      { time: "22:14", text: "You were just going to check one thing." },
      { time: "22:31", text: "One more video." },
      { time: "23:02", text: "Last one, then sleep." },
      { time: "23:47", text: "You forgot what you came to check." },
    ],
    end: {
      time: "00:38",
      title: "It isn’t you.",
      body: "The feed has no end because it was designed that way. Stop testing your willpower and put some distance in between.",
    },
  },

  tap: {
    label: `How ${n} works`,
    steps: [
      { title: "Tap it once.", body: `You pick the apps to lock beforehand. Then just hold your phone to ${n}.` },
      { title: "The feed is closed.", body: "The apps you chose won’t open. Calls, messages and maps keep working." },
      { title: "The phone goes with you. The key stays here.", body: `To unlock, you have to come back to ${n} and tap again. Those few steps are enough to stop “just a quick look”.` },
    ],
    screen: {
      time: "00:38",
      notifications: [
        { app: "Short video", text: "18 new videos for you" },
        { app: "Social", text: "Emma posted a new story" },
        { app: "Shopping", text: "An item in your cart is on sale" },
      ],
      locked: `You’re ${n}.`,
      lockedNote: "6 apps locked",
      openLabel: "Still open",
      open: ["Calls", "Messages", "Maps", "Music"],
    },
  },

  product: {
    label: "Product",
    steps: [
      { title: "One word on it.", body: "No screen, no lights, no sound. You’re not buying another gadget that wants your attention." },
      { title: "No battery to run out.", body: "It takes the power it needs from your phone at the moment you tap. No charger, no cable." },
      { title: "Fits in your palm.", body: "On a shelf, a console or the kitchen counter, it stays out of your way." },
      { title: "It holds on to the fridge, too.", body: "There are magnets in the back. Fridge, steel door, metal shelf: you decide where the key lives." },
    ],
    diameter: "50 mm",
    height: "15 mm",
  },

  day: {
    title: "Same phone. A different day.",
    body: `${n} is for people who want to keep their phone and leave the feed.`,
    moments: [
      {
        time: "09:10",
        title: "For finishing work without interruptions.",
        body: "Your phone is on the desk and clients can call. The key to the feed is on the shelf in the hallway.",
        media: { ...img.work, alt: `A navy ${n} on a wooden shelf in front, a woman working on her laptop in the room behind; her phone is on the desk` },
      },
      {
        time: "16:40",
        title: "For anyone studying for an exam.",
        body: "A break should last one tangerine, not one hour.",
        media: { ...img.study, alt: `An off-white ${n} and a tangerine on a kitchen counter, a student writing in the room behind; his phone is on the desk` },
      },
      {
        time: "19:30",
        title: "For families who want to hear each other.",
        body: `One ${n} is enough for the whole home. It lives on the fridge, and everyone taps their phone on the way to dinner.`,
        media: { ...img.dinner, alt: `A terracotta ${n} on a refrigerator door, three generations of a family sharing bread at the dinner table behind` },
      },
      {
        time: "23:15",
        title: "For anyone who wants their sleep back.",
        body: `Your alarm is by the bed, ${n} is in the hallway. “One more video” now means getting up.`,
        media: { ...img.sleep, alt: `A navy ${n} on a console in a dark hallway, a man asleep beyond the open door; his phone is on the nightstand` },
      },
    ],
  },

  tried: {
    title: "You have probably tried these.",
    rows: [
      { method: "Screen Time", why: "“Ignore limit” is one tap away." },
      { method: "Blocker apps", why: "The lock and the key live on the same phone. Most charge you every month." },
      { method: "Leaving your phone in another room", why: "Calls, maps and your alarm stay in the other room as well." },
      { method: "Promising yourself", why: "Whole teams work to keep you there for one more minute." },
    ],
    answer: { method: n, why: "The lock is on the phone, the key is somewhere else. The walk between them is up to you." },
  },

  value: {
    title: "Pay once. Get time back every day.",
    body: "How much time would you like back each day?",
    slider: "Minutes you want back each day",
    minutes: "{n} minutes",
    yearly: "{hours} hours",
    yearlyNote: "back in your first year",
    perHour: "Each hour you take back costs {price}.",
    after: "Year two costs ₺0, because there is no subscription.",
    footnote: "Math: minutes × 365 ÷ 60 and the launch price. How much you take back is up to you.",
  },

  facts: {
    title: "What you’d want to know before buying.",
    rows: [
      { label: "Payment", body: "Once. The app is free and every feature is included." },
      { label: "Phones", body: "iPhones on iOS 17 or later, and phones with NFC on Android 12 or later." },
      { label: "Household", body: `One ${n} works with as many phones as you like. Everyone picks their own list.` },
      { label: "Emergencies", body: `Calls never lock. Messages stay open unless you choose to block them. If ${n} isn’t with you, the app gives you 5 emergency unlocks.` },
      { label: "Commitment", body: "With Strict Mode on, deleting the app won’t get you past the lock (iPhone)." },
      { label: "Returns", body: "Within 30 days, no questions asked." },
      { label: "Warranty", body: "2 years." },
    ],
    palmAlt: `A terracotta ${n} resting in the middle of an open palm`,
  },

  waitlist: {
    title: "Set one aside from the first batch.",
    body: "The first run is limited. People on the list can order before everyone else, at the launch price. You don’t pay anything now.",
    perks: ["Free shipping on the first 1,000 orders", "30-day returns", "2-year warranty"],
    colorLabel: "Your colour",
    colors: {
      kil: { name: "Clay", alt: `${n} in terracotta` },
      gece: { name: "Night", alt: `${n} in navy` },
      tebesir: { name: "Chalk", alt: `${n} in off-white` },
    },
    form: {
      name: "Your name",
      email: "Your email",
      kvkkLink: "I have read the privacy notice",
      kvkkText: "and agree to my data being processed for the waitlist.",
      marketing: "Send me news and offers by email. (Optional)",
      submit: "Save my spot",
      submitting: "Sending",
      successTitle: "You’re on the list{name}.",
      successBody: "We’ll write to you before sales open. Your launch price is set aside.",
      shareTitle: "Tell a friend, too",
      shareText: `I just joined the ${n} waitlist to spend less time on my phone. Join me:`,
      copyLink: "Copy link",
      copied: "Copied",
      honeypot: "Company",
    },
    errors: {
      name: "Enter your name.",
      nameLong: "Names can be up to 80 characters.",
      email: "Enter a valid email address (for example, name@email.com).",
      kvkk: "Accept the privacy notice to continue.",
      generic: "Check the highlighted fields.",
      server: "We couldn’t save your spot. Try again in a moment.",
    },
  },

  sale: {
    title: "Pick your colour, leave the feed.",
    body: "You pay on Shopier’s secure page. Your card details never reach us.",
    button: "Buy on Shopier",
    pickColor: "Remember to choose {color} on the next page.",
    shipping: "Ships within {days} business days",
    faqShipping: "We hand your order to the courier within {days} business days.",
  },

  faq: {
    title: "Questions",
    notFound: "Can’t find yours here?",
    contact: "Write to us",
    items: [
      {
        q: "Can’t I just delete the app to get around it?",
        a: `We tried that too, which is why Strict Mode exists. On iPhone, with Strict Mode on, apps can’t be deleted while a session runs. Android has no Strict Mode.`,
      },
      {
        q: `If I lose ${n}, does my phone stay locked?`,
        a: `No. Use one of your 5 emergency unlocks in the app and everything opens at once. When you get a new ${n}, pairing it takes a few seconds.`,
      },
      {
        q: "What happens in an emergency?",
        a: "Calls never lock. Messages stay open unless you choose to block them. If you need a locked app right then, use an emergency unlock. You can have up to 5; one comes back at the start of each month.",
      },
      {
        q: "Why can’t a free app do the same thing?",
        a: `Because an app keeps its key inside the phone, and opening it takes two seconds. With ${n} the key is physically somewhere else, so there are a few steps between wanting to open an app and being able to.`,
      },
      { q: "Which phones does it work with?", a: "iPhones on iOS 17 or later, and phones with NFC on Android 12 or later." },
      {
        q: "Can more than one person at home use it?",
        a: `Yes. One ${n} works with as many phones as you like, iPhone and Android together. Everyone picks their own list of apps.`,
      },
      { q: "Is there a subscription or any extra fee?", a: `No. You buy ${n} once. The app is free and includes every feature.` },
    ],
    shipping: {
      q: "When will I get it?",
      a: "We’ll set the date once the first production run is confirmed. People on the list hear from us before sales open.",
    },
  },

  footer: {
    spent: "You spent {time} on this page.",
    minutes: "min",
    seconds: "sec",
    rest: "The rest is yours.",
    supportTitle: "Support",
    supportPage: "Help and questions",
    appPrivacy: "App privacy",
    support: [
      { label: "Contact", href: `mailto:${site.email}` },
      { label: "For organizations", href: `mailto:${site.email}?subject=Organizations` },
    ],
    legalTitle: "Legal",
    socialTitle: "Follow",
    rights: "All rights reserved.",
    madeIn: "Designed in Türkiye.",
  },

  cookie: {
    title: "Your cookie choice",
    body: "With your consent we use cookies to improve the site and measure our ads. Essential cookies are always on.",
    accept: "Accept",
    reject: "Essential only",
    policy: "Cookie policy",
  },

  legal: {
    draftNote: "This page is a draft. Have it reviewed by a lawyer before going live.",
    docs: {
      kvkk: {
        path: "data-protection",
        title: "Privacy notice (KVKK)",
        intro: `As the data controller under Turkey’s Personal Data Protection Law No. 6698 (KVKK), ${n} processes your personal data for the purposes described below.`,
        sections: [
          { heading: "Data we process", body: "The name and email address you share in the waitlist form, your colour preference, and your consent choices." },
          { heading: "Purpose and legal basis", body: "To notify you when the product goes on sale and share launch offers. Marketing emails are only sent if you give separate consent." },
          { heading: "Transfers", body: "Your data may be shared, on a limited basis, with the email service providers we work with." },
          { heading: "Your rights", body: `To exercise your rights under Article 11 of the KVKK, write to ${site.email}.` },
        ],
      },
      gizlilik: {
        path: "privacy",
        title: "Privacy policy",
        intro: `This policy explains what information is collected when you visit the ${n} website and how it is used.`,
        sections: [
          { heading: "Information we collect", body: "Information you share in forms and, with your consent, usage data collected through cookies." },
          { heading: "Contact", body: `For any questions, write to ${site.email}.` },
        ],
      },
      cerez: {
        path: "cookies",
        title: "Cookie policy",
        intro: "We use cookies for core functionality and, with your consent, to measure our advertising.",
        sections: [
          { heading: "Essential cookies", body: "Needed for the site to work, such as remembering your language. They can’t be turned off." },
          { heading: "Marketing cookies", body: "Tools like Meta Pixel and Google Analytics only run if you consent. You can change your choice using the link at the bottom of the page." },
        ],
      },
    },
  },

  notFound: {
    title: "This page is taking a break",
    body: "We couldn’t find the page you were looking for. Maybe it’s a good time to put the phone down.",
    cta: "Back to home",
  },
};
