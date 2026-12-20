import { px } from "./images";

export type ArticleCategory = "Dog Care" | "Cat Care" | "Nutrition" | "Grooming" | "Training" | "Pet Lifestyle";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: { name: string; role: string };
  date: string;
  readTime: number;
  image: string;
  featured?: boolean;
  content: Block[];
}

export const articleCategories: ArticleCategory[] = ["Dog Care", "Cat Care", "Nutrition", "Grooming", "Training", "Pet Lifestyle"];

export const articles: Article[] = [
  {
    slug: "puppy-socialization-first-30-days",
    title: "The First 30 Days: A Gentle Guide to Puppy Socialization",
    excerpt: "The window between 3 and 14 weeks shapes how your puppy sees the world. Here's how to make every new experience a positive one — without overwhelming them.",
    category: "Dog Care",
    author: { name: "Dr. Maya Lindqvist", role: "Veterinary Behaviorist" },
    date: "2025-11-18",
    readTime: 6,
    image: px(5763578),
    featured: true,
    content: [
      { type: "p", text: "Bringing a puppy home is equal parts joy and gentle panic. Everything is new to them — the sound of the kettle, the texture of your rug, the neighbor's bicycle. The good news is that the first month at home is also the most powerful time to build a confident, optimistic dog." },
      { type: "h2", text: "Why the socialization window matters" },
      { type: "p", text: "Between roughly three and fourteen weeks of age, puppies form associations unusually quickly. Experiences during this period — good or bad — leave a lasting imprint. The goal is not to expose your puppy to everything, but to make sure that what they do encounter feels safe, predictable and rewarding." },
      { type: "quote", text: "A well-socialized puppy isn't one that has met a hundred dogs. It's one that has learned that new things usually turn out fine." },
      { type: "h2", text: "A simple weekly rhythm" },
      { type: "ul", items: ["Week 1: Let your puppy settle in. Keep visitors to a minimum and reward calm exploration of the house and garden.", "Week 2: Introduce one new surface, sound and person each day. Carry treats everywhere and reward curiosity rather than forcing interaction.", "Week 3: Short, positive car trips — to the drive-through, not the vet. Let your puppy watch the world from a blanket in the park.", "Week 4: Arrange calm, vaccinated dog friends for a supervised play session. Keep it short and end on a high note."] },
      { type: "h2", text: "Reading your puppy's signals" },
      { type: "p", text: "A puppy that freezes, yawns repeatedly or tries to hide is telling you the situation is too much. Give them distance and time. Never scoop them up to 'show them it's fine' — let them choose to approach. Confidence built at the puppy's own pace is confidence that lasts." },
      { type: "p", text: "Keep a simple journal of new experiences. Not only is it a lovely keepsake, it also helps you spot gaps — the vacuum, children, a lift, a rainy day — before they become fears." },
    ],
  },
  {
    slug: "why-cats-knock-things-off-tables",
    title: "Why Does My Cat Knock Things Off Tables? (And Other Feline Mysteries)",
    excerpt: "Gravity experiments at 3 a.m., staring at nothing, the sudden zoomies — we ask feline behaviorists what's really going on inside that furry head.",
    category: "Cat Care",
    author: { name: "Tomás Reyes", role: "Feline Behavior Consultant" },
    date: "2025-11-05",
    readTime: 5,
    image: px(7179371),
    content: [
      { type: "p", text: "Every cat owner has seen it: the slow, deliberate paw extending toward a glass at the edge of the table, the unbroken eye contact, the push. It's not spite. Cats are not capable of spite — but they are brilliant experimenters." },
      { type: "h2", text: "It's science, basically" },
      { type: "p", text: "Cats explore the world with their paws. Tapping and pushing objects tells them whether something is a toy, prey or danger. And when the object makes a satisfying crash and a human comes running? That's a fascinating result worth repeating." },
      { type: "quote", text: "Your cat has learned that knocking a pen off a desk produces a human within eight seconds. That's a very efficient experiment." },
      { type: "h2", text: "Zoomies, midnight yowls and staring at walls" },
      { type: "ul", items: ["Zoomies are short bursts of pent-up energy, usually after using the litter box or just before dusk — a cat's natural hunting time.", "Staring at 'nothing' is usually tracking a sound or a tiny insect we can't perceive. Their hearing extends far beyond ours.", "Night yowling in older cats can signal cognitive changes or high blood pressure — worth a vet check if it's new."] },
      { type: "h2", text: "What to do about it" },
      { type: "p", text: "Give the behavior somewhere to go: puzzle feeders, a tall cat tree by a window and two structured play sessions a day with a wand toy. And, realistically, move the glass away from the edge. Some experiments you simply can't win." },
    ],
  },
  {
    slug: "reading-pet-food-labels",
    title: "How to Read a Pet Food Label Like a Veterinarian",
    excerpt: "‘Chicken flavor’ and ‘made with real chicken’ are not the same thing. Learn to decode ingredient lists, guaranteed analysis and marketing buzzwords.",
    category: "Nutrition",
    author: { name: "Dr. Priya Natarajan", role: "Veterinary Nutritionist" },
    date: "2025-10-22",
    readTime: 7,
    image: px(34952079),
    featured: true,
    content: [
      { type: "p", text: "Pet food packaging is designed to sell, not to inform. The good news is that beneath the barnyard imagery and the word ‘natural’ printed eleven times, there's a legally regulated label that tells you almost everything you need to know." },
      { type: "h2", text: "Start with the ingredient list" },
      { type: "p", text: "Ingredients are listed by weight before cooking. Because fresh meat is roughly 70% water, a ‘chicken first’ claim can be misleading in dry food — much of that weight evaporates. Look for a named meat meal (e.g. ‘chicken meal’, ‘salmon meal’) high on the list alongside fresh meat." },
      { type: "ul", items: ["Named proteins beat vague ones: ‘salmon’ tells you more than ‘fish’, ‘beef’ more than ‘meat and animal derivatives’.", "Whole grains, peas and lentils are fine for most pets. Grain-free is only essential for a diagnosed allergy — which is rarer than marketing suggests.", "By-products aren't automatically bad: organ meats are highly nutritious. ‘Meat by-products’ without naming the species is the one to avoid."] },
      { type: "h2", text: "The guaranteed analysis" },
      { type: "p", text: "Protein and fat percentages are listed as-fed, so wet food always looks ‘lower’ than dry. To compare, convert to dry matter: divide the percentage by (100 − moisture). A wet food with 10% protein and 78% moisture is actually 45% protein on a dry-matter basis." },
      { type: "quote", text: "If the label says ‘flavor’, the product might contain almost none of that ingredient. ‘With chicken’ means at least 3%. ‘Chicken dinner’ means at least 25%." },
      { type: "h2", text: "The one thing to look for every time" },
      { type: "p", text: "Find the statement ‘complete and balanced’ plus the life stage it's formulated for, from a manufacturer who follows WSAVA or AAFCO guidelines. That single line tells you the food has been formulated to meet nutritional requirements — the rest is, mostly, packaging." },
    ],
  },
  {
    slug: "calmer-bath-time-grooming",
    title: "Bath Time Without the Drama: A Calmer Grooming Routine",
    excerpt: "With the right setup, most dogs can learn to tolerate — and even enjoy — a bath. Our groomers share the step-by-step approach they use in the salon.",
    category: "Grooming",
    author: { name: "Ella Hartmann", role: "Head Groomer, Pawsy Studio" },
    date: "2025-10-09",
    readTime: 5,
    image: px(1436139),
    content: [
      { type: "p", text: "Nobody enjoys wrestling a soapy dog around a slippery tub. The secret is to slow down: most bath-time stress comes from rushing, cold water and the feeling of being trapped." },
      { type: "h2", text: "Before the bath" },
      { type: "ul", items: ["Brush out loose hair and mats first — water makes tights tighter.", "Lay a non-slip mat in the tub. Slipping is the number one reason dogs panic.", "Have everything within arm's reach: shampoo, a cup for rinsing, two towels, treats.", "Take a 20-minute walk beforehand. A slightly tired dog is a calmer dog."] },
      { type: "h2", text: "During the bath" },
      { type: "p", text: "Use lukewarm water and start at the neck and back, saving the head for last. Talk quietly and reward stillness with a treat. Lather twice — the first wash removes dirt, the second actually cleans — and rinse far longer than you think necessary. Leftover shampoo is the most common cause of post-bath itching." },
      { type: "quote", text: "Your dog reads your mood before they read the situation. If you're braced for a battle, they will be too." },
      { type: "h2", text: "After the bath" },
      { type: "p", text: "Towel-dry in a warm room and let your dog have a good shake — it's more efficient than any towel. Offer a high-value treat or dinner right after, so the bath becomes the thing that comes before something wonderful." },
    ],
  },
  {
    slug: "loose-leash-walking-7-days",
    title: "Loose-Leash Walking in 7 Days: A Positive-Reinforcement Plan",
    excerpt: "Pulling isn't stubbornness — it works. Dogs pull because it gets them where they want to go faster. Here's how to make walking beside you the faster option.",
    category: "Training",
    author: { name: "Jonah Whitfield", role: "Certified Dog Trainer" },
    date: "2025-09-27",
    readTime: 8,
    image: px(10994369),
    content: [
      { type: "p", text: "Leash pulling is the most common training complaint we hear, and the most fixable. The core insight: dogs repeat what works. If pulling gets them to the park, pulling is a winning strategy. Our job is to change the payoff." },
      { type: "h2", text: "Days 1–2: The foundation" },
      { type: "p", text: "Start inside or in the garden. Hold the lead with both hands at your waist and reward your dog every time they choose to stand near your leg. Use small, soft treats — our jerky strips torn into pea-sized pieces work perfectly. Ten short sessions of two minutes beat one long walk." },
      { type: "h2", text: "Days 3–4: Be a tree" },
      { type: "ul", items: ["The moment the lead tightens, stop walking. Every time. No yanking, no talking — just stop.", "Wait for your dog to look back or step toward you. The instant the lead slackens, mark with 'yes!' and move forward.", "Moving forward is the reward. The world is far more interesting than any treat."] },
      { type: "h2", text: "Days 5–7: Add the distractions" },
      { type: "p", text: "Practice on quieter streets first, gradually adding smells, other dogs and people. Reward generously when your dog passes something tempting. Expect progress to zig-zag — a ‘bad’ walk on day 5 is normal, not a setback." },
      { type: "quote", text: "A loose lead isn't about control. It's about being the most interesting, predictable thing in your dog's environment." },
      { type: "p", text: "Pair the training with a well-fitted harness so pressure lands on the chest rather than the throat. Within a week, most dogs figure out that staying close makes the walk — and the fun — happen faster." },
    ],
  },
  {
    slug: "pet-friendly-home-design",
    title: "Designing a Home Both You and Your Pet Will Love",
    excerpt: "Washable rugs, scratch-proof fabrics and a place for everything. Interior designers share how to create a beautiful home that survives claws, fur and muddy paws.",
    category: "Pet Lifestyle",
    author: { name: "Sofia Marchetti", role: "Interior Designer" },
    date: "2025-09-12",
    readTime: 6,
    image: px(13759826),
    content: [
      { type: "p", text: "Pet-friendly design used to mean hiding the litter box behind a screen and hoping for the best. Today, the most beautiful homes we see are the ones designed around pets from the start." },
      { type: "h2", text: "Choose materials that forgive" },
      { type: "ul", items: ["Performance fabrics — polyester and nylon blends marketed as ‘pet-friendly’ — repel fur and clean with water.", "Tight-weave rugs hide fur; patterned rugs hide stains. Flatweaves are easier to vacuum than deep pile.", "Leather and faux leather are surprisingly pet-proof: claws glance off, and drool wipes away.", "Matte, washable paint in eggshell or satin finish handles nose prints far better than matte flat."] },
      { type: "h2", text: "Give them a place of their own" },
      { type: "p", text: "Dogs and cats are far less likely to claim your sofa if they have an equally comfortable spot nearby. Put a bed in the room where you spend the most time — not the utility room. For cats, vertical space is key: a tall, sturdy cat tree by a window satisfies climbing and scratching instincts." },
      { type: "quote", text: "The most common mistake we see is banishing pet gear to the least pleasant room in the house. Pets want to be where you are." },
      { type: "h2", text: "Storage is the secret" },
      { type: "p", text: "A lidded basket for toys, a closed cabinet for food and a wall hook for leads instantly reduces visual clutter. Keep a washable throw blanket on your pet's favorite chair — it's a five-second fix that protects your furniture and looks intentional." },
    ],
  },
  {
    slug: "truth-about-grain-free-diets",
    title: "The Truth About Grain-Free Diets",
    excerpt: "Grain-free is one of the biggest trends in pet food — but is it actually better? Our veterinary nutritionist separates the evidence from the marketing.",
    category: "Nutrition",
    author: { name: "Dr. Priya Natarajan", role: "Veterinary Nutritionist" },
    date: "2025-08-30",
    readTime: 6,
    image: px(12928245),
    content: [
      { type: "p", text: "Over the past decade, grain-free pet food has gone from niche to mainstream, driven by human food trends rather than veterinary science. Here's what the evidence actually says." },
      { type: "h2", text: "Do dogs need grains?" },
      { type: "p", text: "Dogs are omnivores. Whole grains like brown rice, oats and barley are highly digestible sources of energy, fiber and essential fatty acids. True grain allergies in dogs are rare — well under 1% of skin conditions are caused by food, and of those, most react to animal proteins like beef or chicken rather than grains." },
      { type: "h2", text: "What about heart disease?" },
      { type: "p", text: "In 2018, the FDA began investigating a possible link between certain grain-free diets — particularly those heavy in peas, lentils and potatoes — and a heart condition called dilated cardiomyopathy in dogs. The investigation is ongoing and the picture is complex, but it's a good reason to choose grain-free only when there's a genuine reason to." },
      { type: "quote", text: "Grain-free isn't harmful for most dogs, but it isn't automatically healthier either. It's a choice, not an upgrade." },
      { type: "h2", text: "When grain-free makes sense" },
      { type: "ul", items: ["A diagnosed grain allergy or intolerance, confirmed by an elimination diet with your vet.", "Dogs with certain digestive conditions who do better on a simpler carbohydrate source.", "Owners who simply prefer it — which is fine, as long as the food is complete and balanced from a reputable manufacturer."] },
      { type: "p", text: "The most important decision isn't grain or no grain. It's choosing a food from a company with a veterinary nutritionist on staff, transparent sourcing and a feeding trial behind the recipe." },
    ],
  },
  {
    slug: "seasonal-shedding-brushing-basics",
    title: "Seasonal Shedding: Brushing Basics Every Owner Should Know",
    excerpt: "Twice a year, it snows fur indoors. Understanding your pet's coat cycle — and using the right brush — can cut shedding by up to 90%.",
    category: "Grooming",
    author: { name: "Ella Hartmann", role: "Head Groomer, Pawsy Studio" },
    date: "2025-08-14",
    readTime: 4,
    image: px(9986354),
    content: [
      { type: "p", text: "Shedding is normal, healthy and — annoyingly — seasonal. As daylight hours change, pets shed their undercoat to make way for a new one. For double-coated breeds like Huskies, Retrievers and Maine Coons, this means a few intense weeks of fluff." },
      { type: "h2", text: "Match the brush to the coat" },
      { type: "ul", items: ["Short, smooth coats: a rubber curry brush or grooming glove lifts loose hair and spreads natural oils.", "Medium double coats: an undercoat rake reaches the dense underlayer without damaging the topcoat.", "Long coats: a slicker brush, working in small sections from the skin outward to prevent mats.", "Cats: most tolerate a grooming glove far better than any brush — it feels like petting."] },
      { type: "h2", text: "How often, and for how long?" },
      { type: "p", text: "During shedding season, five to ten minutes a day beats an hour once a week. Frequent short sessions remove hair before it lands on your sofa and dramatically reduce hairballs in cats. Always brush before a bath, and never brush a matted coat wet." },
      { type: "quote", text: "If you're brushing regularly and still finding mats, you're probably only brushing the top layer. Work in rows, like a stylist, all the way to the skin." },
      { type: "p", text: "A diet rich in omega-3 fatty acids, plenty of water and regular grooming will keep the coat — and your sofa — in far better shape." },
    ],
  },
  {
    slug: "keeping-indoor-cats-happy",
    title: "Keeping Indoor Cats Happy and Fit",
    excerpt: "Indoor cats live longer, but they need a home that lets them climb, hunt, scratch and hide. Here's how to turn four walls into a feline paradise.",
    category: "Cat Care",
    author: { name: "Tomás Reyes", role: "Feline Behavior Consultant" },
    date: "2025-07-21",
    readTime: 7,
    image: px(7725617),
    featured: true,
    content: [
      { type: "p", text: "Indoor cats live significantly longer than outdoor cats — but only if their environment meets their needs. Cats that can't climb, hunt or scratch develop boredom, overeating and behavioral problems. The solution is simpler than you might think." },
      { type: "h2", text: "Think vertically" },
      { type: "p", text: "Cats experience height as safety and status. A tall, sturdy cat tree, a window perch and a couple of shelves turn a small apartment into a multi-story territory. Place the tallest structure near a window with a view — bird-watching is feline television." },
      { type: "h2", text: "Hunt for dinner" },
      { type: "p", text: "In the wild, cats hunt ten to twenty small meals a day. Eating from a bowl twice a day removes the most natural part of their lives. Puzzle feeders, food-dispensing balls and hiding small portions around the house restore that instinct and keep waistlines in check." },
      { type: "quote", text: "The best enrichment costs nothing: five minutes with a wand toy, twice a day, mimics a complete hunt — stalk, chase, catch, kill — and leaves a cat deeply satisfied." },
      { type: "h2", text: "Scratch, hide, repeat" },
      { type: "ul", items: ["Provide at least one tall, sturdy scratching post plus a horizontal cardboard scratcher. Place them near sleeping spots, where cats stretch and scratch.", "Cats need hiding places at every level — a covered cave bed, a box, a space under a shelf. Hiding is how cats self-soothe.", "Multiple cats need multiple resources: one litter box per cat plus one, and separate feeding stations out of sight of each other."] },
      { type: "p", text: "A happy indoor cat is one with choices: high or low, sun or shade, company or solitude. Give them options, and they'll give you years of purring." },
    ],
  },
  {
    slug: "traveling-with-pets-road-trip-checklist",
    title: "Traveling with Pets: A Road-Trip Checklist",
    excerpt: "From acclimating your pet to the car to packing the perfect travel kit, here's everything you need for a smooth journey — and a calm arrival.",
    category: "Pet Lifestyle",
    author: { name: "Hannah Okafor", role: "Travel Writer & Dog Mum" },
    date: "2025-07-03",
    readTime: 5,
    image: px(16196268),
    content: [
      { type: "p", text: "A road trip with your pet can be the best weekend of the year — or the longest three hours of your life. Preparation makes the difference." },
      { type: "h2", text: "Before you leave" },
      { type: "ul", items: ["Take short practice drives in the weeks before, ending somewhere fun — a walk, a treat, a friend's house.", "Book pet-friendly accommodation in advance and confirm any weight limits or fees.", "Make sure microchip details and ID tags are up to date, with your mobile number.", "Pack a copy of vaccination records and your vet's contact details."] },
      { type: "h2", text: "The travel kit" },
      { type: "p", text: "Bring more water than you think you need, a spill-proof travel bottle with a built-in bowl, your pet's regular food, a leash, waste bags, a towel, any medication and a familiar blanket or toy. The scent of home does wonders for nervous travelers." },
      { type: "quote", text: "Never feed a large meal right before a drive. A light snack two hours beforehand keeps nausea at bay — for dogs and for cats who'd rather tell you about it later." },
      { type: "h2", text: "On the road" },
      { type: "p", text: "Restrain your pet with a harness seat belt or a secured carrier — in a crash, an unrestrained dog becomes a projectile. Stop every two to three hours for water, a toilet break and a stretch. Never leave a pet alone in a parked car, even in shade, even for a minute." },
      { type: "p", text: "Arrive before dark if you can. A tired pet in a strange room is much easier to settle when there's been a good walk and a familiar-smelling bed waiting." },
    ],
  },
  {
    slug: "senior-dogs-golden-years",
    title: "Senior Dogs: Adapting Care for the Golden Years",
    excerpt: "Grey muzzles deserve extra care. From joint support to mental stimulation, here's how to help your older dog stay comfortable, mobile and joyful.",
    category: "Dog Care",
    author: { name: "Dr. Maya Lindqvist", role: "Veterinary Behaviorist" },
    date: "2025-06-18",
    readTime: 6,
    image: px(10117512),
    content: [
      { type: "p", text: "Dogs are generally considered senior at around seven for larger breeds and ten for smaller ones. But age is far more than a number: with a few adjustments, many senior dogs stay active, playful and sharp well into their teens." },
      { type: "h2", text: "Movement is medicine" },
      { type: "p", text: "Gentle, consistent exercise keeps joints lubricated and muscles strong. Shorter, more frequent walks suit older dogs better than one long hike. Swimming is wonderful for arthritic dogs, and soft orthopedic bedding takes pressure off stiff joints at night." },
      { type: "h2", text: "Feed for the years ahead" },
      { type: "p", text: "Senior formulas are typically lower in calories and enriched with glucosamine, omega-3s and antioxidants. Keep an eye on weight — even a kilogram or two extra puts real strain on ageing joints — and always make diet changes gradually over a week." },
      { type: "quote", text: "Old dogs can learn new tricks, and they should. Mental stimulation is one of the best protections against cognitive decline." },
      { type: "h2", text: "Keep the mind busy" },
      { type: "ul", items: ["Scent games: hide treats around the room and let your dog hunt.", "New, gentle routes on walks provide fresh smells without extra distance.", "Puzzle feeders slow down mealtime and give the brain a workout.", "Short training refreshers — sit, stay, shake — maintain confidence and communication."] },
      { type: "p", text: "Most of all, be patient. Senior dogs may be slower on stairs and quicker to nap, but their capacity for joy — a familiar voice, a sunny spot, your hand on their head — only grows with the years." },
    ],
  },
  {
    slug: "clicker-training-101",
    title: "Clicker Training 101: Start Communicating with Your Pet",
    excerpt: "A small plastic box might be the most powerful training tool you'll ever own. Learn how clicker training works and how to get started today.",
    category: "Training",
    author: { name: "Jonah Whitfield", role: "Certified Dog Trainer" },
    date: "2025-05-29",
    readTime: 5,
    image: px(27177031),
    content: [
      { type: "p", text: "Clicker training is based on a simple idea: mark the exact moment your pet does something right, then reward it. The ‘click’ becomes a promise — a treat is coming — that lets you communicate with precision words can't match." },
      { type: "h2", text: "Charging the clicker" },
      { type: "p", text: "Before you ask for anything, teach your pet what the click means. Click, then immediately give a treat. Repeat ten to fifteen times in a quiet room. Soon, the click itself gets a little tail wag or a pricked ear — that's when you know it's working." },
      { type: "h2", text: "Shape the behavior you want" },
      { type: "ul", items: ["Start with something your pet already does, like sitting or making eye contact.", "Click at the exact moment it happens, then treat. Timing is everything — even half a second late marks the wrong thing.", "Add a cue word only once the behavior is reliable. Say ‘sit’ as the bottom touches the floor, then click.", "Keep sessions to three to five minutes. Always end on a success."] },
      { type: "quote", text: "Clicker training doesn't just teach behaviors — it teaches your pet that trying new things is safe. That's the real magic." },
      { type: "p", text: "Clicker training works for cats, birds and rabbits too. Whether you're teaching a recall, a trick or just a calmer greeting at the door, the click gives you a shared language with the animals you love." },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
export const relatedArticles = (article: Article, count = 3) =>
  articles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, count);
