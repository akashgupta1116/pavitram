import { siteConfig } from "@/config/site";

/** Copy that lives outside components so it is easy to edit. */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

/** PLACEHOLDER policies: confirm every answer below with the business before launch. */
export const faqGroups: FaqGroup[] = [
  {
    id: "contents",
    title: "Product contents",
    items: [
      {
        id: "contents-listed",
        question: "How do I know what is inside a kit?",
        answer:
          "Every kit page has a “What’s Inside This Kit?” section listing each item and its quantity, so you can check it against your family’s pooja vidhi before ordering.",
      },
      {
        id: "contents-fresh",
        question: "Do the kits include flowers, fruit or other fresh items?",
        answer:
          "No. Fresh flowers, fruit, milk, ghee and banana leaves are best bought locally on the day of the pooja, so we leave them out. Each product page says clearly what is and isn’t included.",
      },
      {
        id: "contents-customise",
        question: "Can I change the items in a kit?",
        answer:
          "Message us on WhatsApp and we will do our best to adjust a kit to your family’s tradition, for example by swapping or adding an item. Customised kits may take a little longer to prepare.",
      },
      {
        id: "contents-guide",
        question: "Will I get instructions for the pooja?",
        answer:
          "Several of our kits include a printed booklet with the aarti, katha or vidhi. Check the contents list on the product page to see which ones do.",
      },
    ],
  },
  {
    id: "ordering",
    title: "Ordering",
    items: [
      {
        id: "ordering-how",
        question: "How do I place an order?",
        answer:
          "Add your products to the bag and tap “Order via WhatsApp”. WhatsApp opens with your order summary already written. Send it to us and we will reply with the next steps. You can also use “Buy via WhatsApp” on any product page to order a single item.",
      },
      {
        id: "ordering-account",
        question: "Do I need to create an account?",
        answer:
          "No. There is no account or checkout on this website. Your bag is saved in your own browser, and your order is confirmed with us over WhatsApp.",
      },
      {
        id: "ordering-confirm",
        question: "When is my order confirmed?",
        answer:
          "An order is confirmed only after we reply on WhatsApp, confirm availability and the total, and you complete payment. Sending the message alone does not reserve the items.",
      },
      {
        id: "ordering-gift",
        question: "Can I send a kit as a gift with a message?",
        answer:
          "Yes. Mention the recipient’s address and your message on WhatsApp, and we will include a handwritten card where the product supports it, such as the Spiritual Gift Box.",
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    items: [
      {
        id: "shipping-time",
        question: "How long will delivery take?",
        answer: `${siteConfig.delivery.dispatch} ${siteConfig.delivery.transit}`,
      },
      {
        id: "shipping-charges",
        question: "What are the shipping charges?",
        answer: siteConfig.delivery.charges,
      },
      {
        id: "shipping-festival",
        question: "I need my kit before a festival. What should I do?",
        answer:
          "Order as early as you can, and tell us the date of your pooja when you message us on WhatsApp. We will let you know honestly whether we can deliver in time.",
      },
      {
        id: "shipping-packaging",
        question: "How are the items packed?",
        answer: siteConfig.delivery.packaging,
      },
    ],
  },
  {
    id: "payment",
    title: "Payment",
    items: [
      {
        id: "payment-methods",
        question: "How do I pay?",
        answer:
          "After you send your order on WhatsApp, we share the available payment options and the payment details in the same chat. There is no online payment on this website.",
      },
      {
        id: "payment-safety",
        question: "Is it safe to pay over WhatsApp?",
        answer:
          "We will only ever share payment details from our official WhatsApp number listed on this website. We will never ask you for card numbers, PINs or OTPs. If anything looks unusual, contact us on the number listed on our Contact page before paying.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns and cancellations",
    items: [
      {
        id: "returns-policy",
        question: "Can I return a product?",
        answer:
          "Because pooja items are personal and many are consumable, we can’t usually accept returns once a kit has been delivered and opened. If something arrives damaged, incomplete or different from your order, message us on WhatsApp within 48 hours of delivery with a few photos and we will make it right.",
      },
      {
        id: "returns-cancel",
        question: "Can I cancel or change my order?",
        answer:
          "You can ask to cancel or change an order on WhatsApp any time before it is dispatched. Once it has shipped, it can’t be cancelled.",
      },
    ],
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  /** A description of the kind of customer, not a real person. */
  persona: string;
}

/** ILLUSTRATIVE SAMPLE CONTENT: not real customer reviews. Replace with verified reviews when available. */
export const sampleTestimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Everything for the Griha Pravesh was in one box, in the order we needed it. We spent the morning with family instead of running to the market.",
    persona: "A family moving into a new home",
  },
  {
    id: "t2",
    quote:
      "I like that every item is listed. I knew exactly what was inside before ordering and nothing was missing on the day.",
    persona: "A first-time festival host",
  },
  {
    id: "t3",
    quote:
      "Ordering on WhatsApp felt personal. A quick question about the kit, a quick answer, and it arrived neatly packed.",
    persona: "A gifting customer",
  },
];

export const whyChoose = [
  {
    id: "curated",
    icon: "sparkles",
    title: "Thoughtfully curated",
    text: "Each kit is put together around a real ritual, so you get what the occasion needs and nothing you don’t.",
  },
  {
    id: "quality",
    icon: "gem",
    title: "Quality essentials",
    text: "We choose dependable, everyday-use essentials, from fragrant incense to brass that lasts.",
  },
  {
    id: "packed",
    icon: "package",
    title: "Packed with care",
    text: "Powders, wicks and brassware are packed separately and securely so they reach you in good order.",
  },
  {
    id: "convenient",
    icon: "message",
    title: "Convenient shopping",
    text: "Browse, build your bag and place your order in one WhatsApp message. No accounts or forms.",
  },
] as const;

export const howItWorks = [
  {
    id: "explore",
    icon: "compass",
    title: "Explore our collection",
    text: "Browse kits by occasion or essentials by category, and see exactly what is inside each one.",
  },
  {
    id: "choose",
    icon: "bag",
    title: "Choose your essentials",
    text: "Add the kits and essentials you need to your bag. Change quantities until it feels right.",
  },
  {
    id: "order",
    icon: "message",
    title: "Order conveniently via WhatsApp",
    text: "Send your order summary to us on WhatsApp. We confirm the details and guide you through the next steps.",
  },
] as const;
