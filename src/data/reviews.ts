export interface Testimonial {
  name: string;
  location: string;
  pet: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Amelia Hart",
    location: "Portland, OR",
    pet: "Biscuit, Golden Retriever",
    rating: 5,
    text: "The CloudNine bed arrived two days after ordering and Biscuit hasn't slept anywhere else since. The quality is honestly better than my own mattress. Pawsy has become my first stop for everything.",
  },
  {
    name: "Daniel Okafor",
    location: "Austin, TX",
    pet: "Miso & Nori, rescue cats",
    rating: 5,
    text: "Both of my cats are notoriously fussy. The Whisker-Lick pâté is the first food they finish without protest. The subscription demo made it so easy to work out how often I'd need deliveries.",
  },
  {
    name: "Sofia Marchetti",
    location: "Brooklyn, NY",
    pet: "Poppy, Cockapoo",
    rating: 5,
    text: "I set up a pet profile for Poppy and the recommendations were spot on — her favorite category is grooming and the slicker brush has been a game changer. Shipping was fast and the packaging was lovely.",
  },
  {
    name: "James Whitfield",
    location: "Denver, CO",
    pet: "Atlas, Border Collie",
    rating: 4,
    text: "Atlas destroys most toys within a week, but the Rope Tug has lasted four months of daily games. One star off only because I wish the lead came in a longer length — everything else has been perfect.",
  },
  {
    name: "Priya Raman",
    location: "Seattle, WA",
    pet: "Chutney, Rabbit",
    rating: 5,
    text: "It's hard to find quality products for rabbits, but the Timothy Hay is the freshest I've bought and the wooden hideout is beautiful enough to leave in the living room. Chutney approves.",
  },
  {
    name: "Lucas Moreau",
    location: "Chicago, IL",
    pet: "Kiwi, Cockatiel",
    rating: 5,
    text: "The foraging wheel has kept Kiwi busy for hours every day. You can tell the products are curated by people who actually own pets. The journal is a lovely bonus — I've learned so much.",
  },
];

export interface Review {
  name: string;
  rating: number;
  title: string;
  text: string;
  date: string;
  verified: boolean;
}

export const reviewPool: Review[] = [
  { name: "Emma R.", rating: 5, title: "Exceeded expectations", text: "Beautifully made, arrived quickly and my pet took to it immediately. Would absolutely buy again.", date: "2025-11-28", verified: true },
  { name: "Jack T.", rating: 5, title: "Worth every penny", text: "I was hesitant about the price but the quality is obvious the moment you unbox it. Pawsy is now my go-to.", date: "2025-11-14", verified: true },
  { name: "Hannah L.", rating: 4, title: "Great, minor quibble", text: "Does exactly what it says. Took one star off because delivery took a day longer than estimated, but the product itself is lovely.", date: "2025-10-30", verified: true },
  { name: "Marcus B.", rating: 5, title: "My dog is obsessed", text: "Honestly didn't expect such a strong reaction. He carries it around the house with him. Excellent quality.", date: "2025-10-19", verified: false },
  { name: "Yuki S.", rating: 5, title: "Beautiful and practical", text: "Looks great in our home and is easy to clean. The little details — packaging, the tag, the stitching — feel premium.", date: "2025-10-02", verified: true },
  { name: "Olivia P.", rating: 5, title: "Second purchase", text: "Loved it so much we bought one for my parents' dog too. Consistent quality across orders.", date: "2025-09-21", verified: true },
  { name: "George A.", rating: 4, title: "Solid, would recommend", text: "Good value for the quality. The size guide was accurate, which I appreciate.", date: "2025-09-08", verified: true },
  { name: "Fatima K.", rating: 5, title: "Finally, something that lasts", text: "My cat ignores most toys but this one has been in rotation daily for a month. Very happy.", date: "2025-08-27", verified: true },
  { name: "Ethan W.", rating: 5, title: "Perfect for our puppy", text: "Gentle, well-made and exactly as described. Customer service answered my sizing question within an hour.", date: "2025-08-12", verified: false },
  { name: "Chloe D.", rating: 5, title: "Lovely quality", text: "You can tell this was designed with real pets in mind. Zero complaints.", date: "2025-07-30", verified: true },
  { name: "Noah F.", rating: 4, title: "Good product", text: "Does the job well. Would like more color options, but that's just me being picky.", date: "2025-07-15", verified: true },
  { name: "Isabella M.", rating: 5, title: "Impressed", text: "Fast shipping, thoughtful packaging and a product that actually works. Five stars.", date: "2025-07-01", verified: true },
];

export interface Faq {
  q: string;
  a: string;
}

export const faqGroups: { title: string; icon: string; items: Faq[] }[] = [
  {
    title: "Orders & Shipping",
    icon: "truck",
    items: [
      { q: "How long does delivery take?", a: "Standard delivery takes 3–5 business days within the continental US, and express delivery arrives in 1–2 business days. Orders placed before 2 pm ET ship the same day." },
      { q: "Do you offer free shipping?", a: "Yes — standard shipping is free on all orders over $49. Below that, standard shipping is a flat $5.95. Express delivery is $9.95 regardless of order value." },
      { q: "Can I track my order?", a: "Absolutely. Once your order ships you'll receive an email with a tracking link. You can also track any order on our Order Tracking page using your order number." },
      { q: "Do you ship internationally?", a: "We currently ship to the US, Canada, the UK and the EU. International shipping rates are calculated at checkout and typically arrive within 7–10 business days." },
    ],
  },
  {
    title: "Returns & Refunds",
    icon: "refresh",
    items: [
      { q: "What is your return policy?", a: "You can return any unused item in its original packaging within 30 days of delivery for a full refund. If your pet simply doesn't take to a toy or bed, we'll accept it back anyway — that's our Happy Pet Promise." },
      { q: "How do I start a return?", a: "Visit our Returns page, enter your order number and choose the items you'd like to return. We'll email you a prepaid shipping label. Refunds are processed within 5 business days of receiving your return." },
      { q: "Can I return opened food or treats?", a: "Unopened food and treats can be returned within 30 days. For opened items, contact us within 14 days and we'll arrange a refund or exchange if your pet didn't like it." },
    ],
  },
  {
    title: "Products & Pets",
    icon: "paw",
    items: [
      { q: "Are your products vet-approved?", a: "Many of them. Any product labelled ‘Vet Approved’ has been reviewed by our veterinary advisory board. All food and supplements meet AAFCO or FEDIAF nutritional standards." },
      { q: "How do I choose the right size?", a: "Every product page includes a size guide with measurements. If you're between sizes, we generally recommend sizing up for beds and harnesses, and sizing down for collars. Our team is happy to help via chat." },
      { q: "What are Pet Profiles?", a: "Pet Profiles let you save details about your pets — their type, breed, age, favorite categories and dietary needs — so we can recommend products that genuinely suit them. Profiles are stored privately in your browser." },
      { q: "Is the subscription a real recurring payment?", a: "No. The subscription feature on Pawsy is a front-end demonstration. It lets you explore delivery frequencies and pricing, but no payment is taken and no recurring charges are created." },
    ],
  },
  {
    title: "Payment & Security",
    icon: "card",
    items: [
      { q: "Which payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, PayPal, Apple Pay and Google Pay. All transactions are encrypted with industry-standard TLS." },
      { q: "Is checkout secure?", a: "Yes. Payments are processed by a PCI-DSS compliant payment provider, so your card details never touch our servers. This demo site does not process real payments." },
      { q: "Can I use more than one discount code?", a: "Only one discount code can be applied per order. Discount codes cannot be combined with bundle savings, but they do apply to the rest of your basket." },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
