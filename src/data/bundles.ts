import { px } from "./images";
import { productBySlug } from "./products";

export interface Bundle {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  items: string[];
  save: number;
  badge?: string;
  petType: "dog" | "cat" | "bird" | "small-pet" | "multi";
}

export const bundles: Bundle[] = [
  {
    slug: "new-puppy-starter-kit",
    name: "New Puppy Starter Kit",
    tagline: "Everything for the first month home",
    description: "A soft rope tug for teething, a comforting plush duck, gentle jerky training treats and an oatmeal shampoo safe for puppies over 12 weeks. The kit we wish we'd had on day one.",
    image: px(5763578),
    items: ["rope-tug-rainbow-knot", "squeaky-plush-duck", "chicken-jerky-strips", "oatmeal-aloe-shampoo"],
    save: 12,
    badge: "Most gifted",
    petType: "dog",
  },
  {
    slug: "cat-comfort-bundle",
    name: "Cat Comfort Bundle",
    tagline: "Cosy, calm and irresistibly soft",
    description: "A hooded cave bed, a self-warming thermal mat and a catnip kicker fish for rainy afternoons. Designed for cats who value a good nap — which is all of them.",
    image: px(41299659),
    items: ["hooded-cave-bed-cats", "heated-thermal-cat-mat", "catnip-kicker-fish"],
    save: 15,
    petType: "cat",
  },
  {
    slug: "happy-bird-essentials",
    name: "Happy Bird Essentials",
    tagline: "For song, colour and curiosity",
    description: "A premium seed mix, a foraging puzzle wheel and a feather-conditioning bath mist. Everything a cockatiel or small parrot needs to stay bright and busy.",
    image: px(29155184),
    items: ["cockatiel-seed-mix", "foraging-puzzle-wheel", "bird-bath-spray"],
    save: 8,
    petType: "bird",
  },
  {
    slug: "grooming-essentials-kit",
    name: "Grooming Essentials Kit",
    tagline: "Salon results, living-room calm",
    description: "Our best-selling self-cleaning slicker, an undercoat rake for shedding season and the oatmeal shampoo groomers reach for first. A calmer routine for both of you.",
    image: px(8498861),
    items: ["self-cleaning-slicker-brush", "deshedding-undercoat-rake", "oatmeal-aloe-shampoo", "paw-balm-shea-coconut"],
    save: 14,
    petType: "multi",
  },
  {
    slug: "playtime-collection",
    name: "Playtime Collection",
    tagline: "Tug, wobble, fetch, repeat",
    description: "Three of our most-loved toys in one box: the rainbow rope tug, the interactive wobble dispenser and a flying fetch ring. Ideal for high-energy dogs who need a job.",
    image: px(14084426),
    items: ["rope-tug-rainbow-knot", "wobble-treat-dispenser", "flying-disc-fetch-ring"],
    save: 10,
    badge: "Best value",
    petType: "dog",
  },
];

export const bundleItems = (b: Bundle) =>
  b.items.map((slug) => productBySlug(slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));

export const bundleValue = (b: Bundle) => bundleItems(b).reduce((sum, p) => sum + p.price, 0);
export const bundlePrice = (b: Bundle) => Math.round((bundleValue(b) - b.save) * 100) / 100;

export interface Frequency {
  weeks: number;
  label: string;
  discount: number;
  hint: string;
}

export const subscriptionFrequencies: Frequency[] = [
  { weeks: 2, label: "Every 2 weeks", discount: 5, hint: "Multi-pet homes" },
  { weeks: 4, label: "Every 4 weeks", discount: 10, hint: "Most popular" },
  { weeks: 6, label: "Every 6 weeks", discount: 12, hint: "Small breeds" },
  { weeks: 8, label: "Every 8 weeks", discount: 15, hint: "Best value" },
];

export const subscriptionProducts = [
  "meadowland-lamb-dog-food",
  "ocean-catch-salmon-dog-food",
  "whisker-lick-chicken-pate",
  "featherlight-kitten-food",
  "timothy-hay-meadow-mix",
  "senior-joint-support-formula",
];
