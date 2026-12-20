import { Heart, Leaf, ShieldCheck, Sparkles, Mail, ArrowRight, Users } from "lucide-react";
import { container, SectionHeading } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/ProductImage";
import aboutImg from "@/assets/about.jpg";
import storyImg from "@/assets/story.jpg";

const values = [
  { icon: Heart, title: "Pets first, always", text: "Every product is tested by real pets before it earns a place on our shelves. If they turn their nose up, so do we." },
  { icon: ShieldCheck, title: "Vet-approved", text: "Our veterinary advisory board reviews every food, supplement and care product for safety and efficacy." },
  { icon: Leaf, title: "Kind to the planet", text: "Recyclable packaging, responsibly sourced ingredients and brands that share our commitment to sustainability." },
  { icon: Sparkles, title: "Curated, not crowded", text: "We'd rather stock 60 brilliant products than 6,000 average ones. Fewer choices, better ones." },
];

const timeline = [
  { year: "2016", title: "A garage in Portland", text: "Two friends, one anxious rescue dog named Biscuit, and a frustration with pet aisles full of mystery ingredients." },
  { year: "2018", title: "First curated collection", text: "Twelve products, a hand-built website and a promise: nothing we wouldn't give to our own pets." },
  { year: "2020", title: "Vet advisory board", text: "We invited three veterinary specialists to review every product. The Happy Pet Promise — 30-day returns — launched the same year." },
  { year: "2023", title: "Small pets & birds join the family", text: "Hay, hideouts and foraging toys for the smallest members of the household, curated with the same care." },
  { year: "2025", title: "12,400 happy pet parents… and counting", text: "Now serving dogs, cats, rabbits, hamsters, parrots and their people across four countries." },
];

const team = [
  { name: "Maya Lindqvist", role: "Head Veterinarian", color: "#174E48" },
  { name: "Ella Hartmann", role: "Head Groomer", color: "#FF806B" },
  { name: "Tomás Reyes", role: "Feline Specialist", color: "#2E8B6A" },
  { name: "Jonah Whitfield", role: "Training Lead", color: "#D9A441" },
];

export default function AboutPage() {
  return (
    <div>
      <section className={container + " grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-16"}>
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">About Pawsy</span>
          <h1 className="mt-3 text-4xl font-black leading-tight text-teal sm:text-5xl lg:text-6xl">Because every paw deserves the best.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            We're a small team of vets, groomers, trainers and devoted pet parents who believe shopping for your pet should feel as good as life with them. Since 2016 we've curated food, toys and care essentials that we'd proudly give our own animals — and nothing else.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/shop" iconRight={<ArrowRight size={16} />}>Shop the collection</Button>
            <Button to="/contact" variant="outline">Say hello</Button>
          </div>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-[32px] shadow-lift">
            <img src={aboutImg} alt="Hands petting a smiling corgi" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white px-4 py-3 shadow-lift sm:-left-6">
            <p className="font-display text-2xl font-black text-teal">9 yrs</p>
            <p className="text-xs text-ink-soft">of curating with care</p>
          </div>
        </div>
      </section>

      <section className="bg-mint/50 py-16">
        <div className={container}>
          <SectionHeading centered eyebrow="Our promise" title="The Pawsy standard" subtitle="Four principles behind every product on our shelves." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal"><v.icon size={22} /></span>
                <h3 className="mt-4 text-lg font-extrabold text-teal">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl bg-teal p-8 text-center text-white sm:grid-cols-4">
            {[["12,400+", "happy pet parents"], ["56", "curated products"], ["4", "species served"], ["96%", "would recommend"]].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-3xl font-black text-butter">{v}</p>
                <p className="text-sm text-white/80">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="story" className={container + " scroll-mt-32 py-16"}>
        <SectionHeading eyebrow="Our story" title="From one anxious dog to a whole pack" subtitle="How a garage in Portland became a home for pet lovers everywhere." />
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-[32px] shadow-card">
            <img src={storyImg} alt="A ginger kitten sleeping in a basket" className="h-full min-h-[320px] w-full object-cover" loading="lazy" />
          </div>
          <ol className="relative space-y-8 border-l-2 border-mint pl-8">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-coral ring-4 ring-cream" />
                <p className="font-display text-sm font-black uppercase tracking-wider text-coral-text">{t.year}</p>
                <h3 className="mt-1 text-xl font-extrabold text-teal">{t.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mint/50 py-16">
        <div className={container}>
          <SectionHeading centered eyebrow="The people behind the paws" title="Meet the team" subtitle="Vets, groomers, trainers and lifelong pet parents." />
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="rounded-3xl bg-white p-6 text-center shadow-card ring-1 ring-black/[0.03]">
                <Avatar name={m.name} color={m.color} size={72} className="mx-auto ring-4 ring-mint" />
                <p className="mt-4 font-bold text-ink">{m.name}</p>
                <p className="text-sm text-ink-soft">{m.role}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[32px] bg-white p-8 shadow-card ring-1 ring-black/[0.03] sm:flex-row">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-butter text-teal"><Users size={26} /></span>
              <div>
                <h3 className="text-xl font-extrabold text-teal">Join the Pawsy pack</h3>
                <p className="text-sm text-ink-soft">We're always looking for passionate pet people.</p>
              </div>
            </div>
            <a href="mailto:careers@pawsy.example" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-bold text-white hover:bg-teal-dark"><Mail size={16} /> careers@pawsy.example</a>
          </div>
        </div>
      </section>
    </div>
  );
}
