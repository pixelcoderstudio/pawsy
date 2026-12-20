import type { ShopCategory, PetType } from "./types";
import { px } from "./images";
import { products } from "./products";

export interface Category {
  slug: ShopCategory;
  name: string;
  short: string;
  description: string;
  image: string;
  icon: "dog" | "cat" | "small-pet" | "bird" | "food" | "toy" | "bed" | "grooming" | "collar";
  tone: "mint" | "butter" | "coral" | "sand";
  productCount: number;
}

const base: Omit<Category, "productCount">[] = [
  {
    slug: "dogs",
    name: "Dogs",
    short: "Shop dogs",
    description:
      "From puppies to seniors, everything your dog needs to live their happiest life — nutritious food, toys that last, beds they'll never leave and gear for every adventure.",
    image: px(28914761),
    icon: "dog",
    tone: "butter",
  },
  {
    slug: "cats",
    name: "Cats",
    short: "Shop cats",
    description:
      "Curated for the discerning feline. Silky pâtés, teaser toys, climbing trees and cosy caves that respect your cat's instincts — and your furniture.",
    image: px(39354385),
    icon: "cat",
    tone: "mint",
  },
  {
    slug: "small-pets",
    name: "Small Pets",
    short: "Shop small pets",
    description:
      "Rabbits, guinea pigs, hamsters and chinchillas deserve the very best too. Hay, hideouts and chew toys sized for the smallest members of the family.",
    image: px(28749492),
    icon: "small-pet",
    tone: "coral",
  },
  {
    slug: "birds",
    name: "Birds",
    short: "Shop birds",
    description:
      "Seed blends, foraging puzzles and spacious homes for cockatiels, budgies, parrots and the wild visitors in your garden.",
    image: px(29155184),
    icon: "bird",
    tone: "sand",
  },
  {
    slug: "food-treats",
    name: "Food & Treats",
    short: "Nutritious & delicious",
    description:
      "Carefully sourced recipes with real meat, fish and forage first. Grain-free, senior, puppy and limited-ingredient options — all vet-reviewed.",
    image: px(12928244),
    icon: "food",
    tone: "mint",
  },
  {
    slug: "toys-play",
    name: "Toys & Play",
    short: "Play that matters",
    description:
      "Tug, fetch, pounce and puzzle. Toys designed to burn energy, sharpen minds and strengthen the bond between you and your pet.",
    image: px(38718819),
    icon: "toy",
    tone: "butter",
  },
  {
    slug: "beds-furniture",
    name: "Beds & Furniture",
    short: "Sleep, scratch, perch",
    description:
      "Orthopedic beds, climbing trees, window perches and hideouts. Because a well-rested pet is a happy pet.",
    image: px(11060021),
    icon: "bed",
    tone: "sand",
  },
  {
    slug: "grooming",
    name: "Grooming",
    short: "Look good, feel great",
    description:
      "Gentle shampoos, brushes that pets actually tolerate and dental care that works. Vet-approved formulas for sensitive skin.",
    image: px(8498858),
    icon: "grooming",
    tone: "coral",
  },
  {
    slug: "collars-accessories",
    name: "Collars & Accessories",
    short: "Walk in style",
    description:
      "Hand-finished leather collars, no-pull harnesses, safety lights and travel gear — designed for comfort and built to last.",
    image: px(23021510),
    icon: "collar",
    tone: "mint",
  },
];

export const categories: Category[] = base.map((c) => ({
  ...c,
  productCount: products.filter((p) => (p.category === c.slug ? true : p.petType.includes(c.slug as PetType))).length,
}));

export const categoryBySlug = (slug?: string | null) => categories.find((c) => c.slug === slug);

export const toneClasses: Record<Category["tone"], string> = {
  mint: "bg-mint text-teal",
  butter: "bg-butter text-teal",
  coral: "bg-coral/90 text-white",
  sand: "bg-sand text-teal",
};
