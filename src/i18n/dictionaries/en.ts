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
      alt: `An orange ${n} on a concrete floor in front, a father playing with his daughter by the window far behind; his phone lies next to him`,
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
      { title: "Tap it once.", body: `You pick the apps to lock beforehand. In the app, press and hold the ${n} on screen, then bring your phone close.` },
      { title: "The feed is closed.", body: "The apps you chose won’t open. Calls, messages and maps keep working." },
      { title: "The phone goes with you. The key stays here.", body: `To unlock, you have to come back to ${n} and tap again. Those few steps are enough to stop “just a quick look”.` },
    ],
    app: {
      time: "22:14",
      wordmark: "away",
      name: "AWAY",
      streak: 4,
      streakLabel: "day streak",
      today: "TODAY",
      duration: [["1", "h"], ["25", "min"]],
      awayToday: "away from your phone",
      hold: "HOLD",
      mode: "Work",
      modeSummary: "Blocks · 12 apps, 4 sites",
      focusing: "Focusing",
      locked: "Locked",
      started: "Started at 22:14",
      endHint: "Hold your phone near to end",
      end: "Hold your phone near Away to end",
      emergency: "Emergency exit · 5/5 left",
      tabs: ["Away", "Routines", "Stats", "Settings"],
      sheet: { title: "Ready to Scan", prompt: "Hold your iPhone near Away to start.", done: "Away is ready.", cancel: "Cancel" },
    },
  },

  product: {
    label: "Product",
    steps: [
      { title: "One word on it.", body: "No screen, no lights, no sound. You’re not buying another gadget that wants your attention." },
      { title: "No battery to run out.", body: "It takes the power it needs from your phone at the moment you tap. No charger, no cable." },
      { title: "Fits in your palm.", body: "On a shelf, a console or the kitchen counter, it stays out of your way." },
      { title: "It holds on to the fridge, too.", body: "There’s a magnet in the back. Fridge, steel door, metal shelf: you decide where the key lives." },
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
        media: { ...img.work, alt: `A grey ${n} on a wooden shelf in front, a woman working on her laptop in the room behind; her phone is on the desk` },
      },
      {
        time: "16:40",
        title: "For anyone studying for an exam.",
        body: "A break should last one tangerine, not one hour.",
        media: { ...img.study, alt: `A white ${n} and a tangerine on a kitchen counter, a student writing in the room behind; his phone is on the desk` },
      },
      {
        time: "19:30",
        title: "For families who want to hear each other.",
        body: `One ${n} is enough for the whole home. It lives on the fridge, and everyone taps their phone on the way to dinner.`,
        media: { ...img.dinner, alt: `An orange ${n} on a refrigerator door, three generations of a family sharing bread at the dinner table behind` },
      },
      {
        time: "23:15",
        title: "For anyone who wants their sleep back.",
        body: `Your alarm is by the bed, ${n} is in the hallway. “One more video” now means getting up.`,
        media: { ...img.sleep, alt: `A grey ${n} on a console in a dark hallway, a man asleep beyond the open door; his phone is on the nightstand` },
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
      { label: "Phones", body: "iPhones on iOS 16.4 or later, and phones with NFC on Android 7 or later." },
      { label: "Household", body: `One ${n} works with as many phones as you like. Everyone picks their own list.` },
      { label: "Modes", body: "Set up separate lists for work, study or sleep. They lock apps and websites, or leave open only the ones you pick." },
      { label: "Routines", body: `A mode starts by itself on the days and times you set. You choose whether it ends on time or when you tap ${n}.` },
      { label: "Emergencies", body: `Calls never lock. Messages stay open unless you choose to block them. If ${n} isn’t with you, the app gives you 5 emergency exits.` },
      { label: "Privacy", body: "There is no account. Your choices and history stay on your phone." },
      { label: "Commitment", body: "With strict mode on, deleting the app won’t get you past the lock (iPhone)." },
      { label: "Safety", body: "Not a toy. Contains small parts and a magnet; keep away from children to avoid choking." },
      { label: "Returns", body: "Within 30 days, no questions asked." },
      { label: "Warranty", body: "2 years." },
    ],
    palmAlt: `An orange ${n} resting in the middle of an open palm`,
  },

  waitlist: {
    title: "Set one aside from the first batch.",
    body: "The first run is limited. People on the list can order before everyone else, at the launch price. You don’t pay anything now.",
    perks: ["Free shipping on the first 1,000 orders", "30-day returns", "2-year warranty"],
    safety: "Not a toy. Contains small parts and a magnet: choking hazard. Keep away from children.",
    safetyLink: "Safety warnings",
    colorLabel: "Your colour",
    colors: {
      turuncu: { name: "Orange", alt: `${n} in orange with a white ring and lettering` },
      gri: { name: "Grey", alt: `${n} in grey with a white ring and lettering` },
      beyaz: { name: "White", alt: `${n} in white with a grey ring and lettering` },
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
        a: `We tried that too, which is why strict mode exists. On iPhone, with strict mode on, apps can’t be deleted while a session runs. Android has no strict mode.`,
      },
      {
        q: `If I lose ${n}, does my phone stay locked?`,
        a: `No. Use one of your 5 emergency exits in the app: hold for 5 seconds and everything opens. When you get a new ${n}, pairing it takes a few seconds.`,
      },
      {
        q: "What happens in an emergency?",
        a: "Calls never lock. Messages stay open unless you choose to block them. If you need a locked app right then, use an emergency exit. You can have up to 5; one comes back at the start of each month.",
      },
      {
        q: "Why can’t a free app do the same thing?",
        a: `Because an app keeps its key inside the phone, and opening it takes two seconds. With ${n} the key is physically somewhere else, so there are a few steps between wanting to open an app and being able to.`,
      },
      {
        q: "Can I lock websites, too?",
        a: "Yes. Add a whole site or just one part of it, such as example.com/page. In Samsung Internet and Edge, only the whole site can be locked.",
      },
      {
        q: "Can you see which apps I lock?",
        a: "No. The app has no account and no server. Your lists, routines and stats stay on your phone, and deleting the app deletes them.",
      },
      { q: "Which phones does it work with?", a: "iPhones on iOS 16.4 or later (iPhone 8 and newer), and phones with NFC on Android 7 or later." },
      {
        q: "Can more than one person at home use it?",
        a: `Yes. One ${n} works with as many phones as you like, iPhone and Android together. Everyone picks their own list of apps.`,
      },
      { q: "Is there a subscription or any extra fee?", a: `No. You buy ${n} once. The app is free and includes every feature.` },
      {
        q: "How is it made, and how heavy is it?",
        a: `The ${n} disc is 3D printed. You may see fine layer lines on the surface, and the shade and texture may differ slightly from the images. It weighs more than 30 grams.`,
      },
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
    updated: "Last updated: 30 December 2026",
    seller: "Data controller and seller: {seller}.",
    docs: {
      kvkk: {
        path: "data-protection",
        title: "Privacy notice (KVKK)",
        intro: `This notice explains how the personal data you share on the ${n} website is processed under Türkiye’s Personal Data Protection Law No. 6698 (KVKK). The data controller is the seller that offers ${n} and runs this site; you can reach us at ${site.email}.`,
        sections: [
          { heading: "What we process", body: "If you fill in the form on the site: your name, email address, colour preference, your consents and when you gave them, the page language, and the link that brought you here. If you write to us: your email address and what you share in your message. If you place an order: your name, delivery address, phone number and order details." },
          { heading: "Why, and on what legal basis", body: "We use form details to tell you when sales open, based on your explicit consent. We use order details to deliver the product and handle returns and warranty, based on performing the contract and our legal obligations. We use your messages to reply to you, based on our legitimate interest. We send marketing emails only if you separately agree." },
          { heading: "How we collect it", body: "Electronically: through the form on the site, by email, and through Shopier for orders." },
          { heading: "Who we share it with", body: "We don’t sell your data. We share only what is needed with the providers that store form entries and email, with Shopier for payment, with the courier, and with authorities where the law requires it. Our email and hosting providers may keep data on servers outside Türkiye." },
          { heading: "How long we keep it", body: "We keep form details until you withdraw consent or they are no longer needed. We keep order and invoice records for as long as the law requires, then delete them." },
          { heading: "Your rights", body: `Under Article 11 of the KVKK you can ask whether your data is processed, request information, correction or deletion, object to processing, and claim compensation for damage. You can withdraw your consent at any time. Write to ${site.email}; we reply within 30 days at the latest.` },
        ],
      },
      gizlilik: {
        path: "privacy",
        title: "Privacy policy",
        intro: `This policy covers the ${n} website. The mobile app collects no personal data; its policy is under “App privacy” at the bottom of the page.`,
        sections: [
          { heading: "When you browse", body: "You don’t create an account. The site is hosted on GitHub Pages, and GitHub may log visitors’ IP addresses for security. We have no access to those logs." },
          { heading: "When you fill in the form", body: "We use your name, email address and colour preference to tell you when sales open. If an ad brought you here, we also record which one." },
          { heading: "When you buy", body: "You pay on Shopier’s page. Your card details never reach us. Shopier shares with us the details needed for delivery." },
          { heading: "Ad measurement", body: "Meta Pixel runs only if you choose “Accept” in the cookie banner. If you don’t, no advertising tool is loaded." },
          { heading: "Contact", body: `For questions about your data or to have it deleted, write to ${site.email}. The privacy notice (KVKK) has the details.` },
        ],
      },
      cerez: {
        path: "cookies",
        title: "Cookie policy",
        intro: "The site keeps a few small records in your browser so that it works. Advertising cookies are used only with your consent.",
        sections: [
          { heading: "Essential records", body: "NEXT_LOCALE: remembers your language, kept for 1 year. cookie-consent: remembers your cookie choice, kept until you delete it. first-touch-utm: notes which link brought you here, deleted when you close the tab." },
          { heading: "Marketing cookies", body: "If you consent, Meta Pixel may use the _fbp and _fbc cookies to measure whether our ads work. They last up to 90 days and the information is sent to Meta." },
          { heading: "Changing your choice", body: "You can change your decision at any time with the “Your cookie choice” link at the bottom of the page. You can delete cookies that were already saved in your browser settings." },
        ],
      },
      guvenlik: {
        path: "safety",
        title: "Safety warnings",
        intro: `${n} is not a toy. It contains small parts and a strong magnet. Use and store it out of the reach of children.`,
        sections: [
          { heading: "Choking hazard", body: "If the product breaks or opens, small parts can come out and cause choking. Don’t give it to babies or young children, and don’t leave it at a height they can reach. If you use it on the fridge, place it high up." },
          { heading: "Magnet", body: "If swallowed, the neodymium magnet inside can cause serious injury to the intestines. If you suspect someone has swallowed a magnet or a part, don’t wait for symptoms: call emergency services (112 in Türkiye) or go to the nearest emergency department." },
          { heading: "Pacemakers and medical devices", body: "Magnets can affect pacemakers and similar devices. Keep the product at least 15 cm away from them and ask your doctor." },
          { heading: "Damaged product", body: `Don’t use the product if its cover is loose or if it is cracked or broken. Don’t try to open it. Put the parts away from children and write to ${site.email}.` },
          { heading: "Heat and cards", body: "Don’t place it on or next to heat sources such as stoves, ovens and radiators. Keep cards with a magnetic stripe away from it." },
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
