import type { Category, CategorySlug } from "@/types/product";

export const categories: Category[] = [
  {
    slug: "pooja-kits",
    name: "Pooja Kits",
    tagline: "Everything for one ritual, in one box",
    description:
      "Complete kits for specific occasions, with every item listed so nothing is missed.",
    image: {
      src: "/images/categories/pooja-kits.jpg",
      alt: "An illustrated pooja kit box with a brass thali, diya and marigolds",
    },
  },
  {
    slug: "daily-essentials",
    name: "Daily Essentials",
    tagline: "For your everyday practice",
    description:
      "Wicks, incense, camphor, roli and other refills for the daily pooja corner at home.",
    image: {
      src: "/images/categories/daily-essentials.jpg",
      alt: "Illustrated incense, brass diyas and small bowls of roli and haldi",
    },
  },
  {
    slug: "festive-collections",
    name: "Festive Collections",
    tagline: "Ready for every celebration",
    description:
      "Seasonal collections prepared for Diwali, Navratri and other festive occasions.",
    image: {
      src: "/images/categories/festive-collections.jpg",
      alt: "Illustrated festive scene with lit diyas, marigold garlands and a rangoli mat",
    },
  },
  {
    slug: "spiritual-gifting",
    name: "Spiritual Gifting",
    tagline: "Gifts with meaning",
    description:
      "Beautifully packed gift boxes for housewarmings, festivals and new beginnings.",
    image: {
      src: "/images/categories/spiritual-gifting.jpg",
      alt: "An illustrated gift box tied with a ribbon beside a lotus and a brass diya",
    },
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return categories.some((category) => category.slug === value);
}
