import { container } from "@/components/ui/Primitives";
import { ShieldCheck, Cookie, FileText, User, Mail } from "lucide-react";

const privacy = [
  { icon: User, title: "Information we collect", text: "In this demo, Pawsy stores your shopping bag, wishlist, pet profiles and demo account details in your browser's local storage only. Nothing is transmitted to a server. No analytics, tracking pixels or third-party cookies are used." },
  { icon: Cookie, title: "Cookies & local storage", text: "We use local storage to remember your preferences between visits. Clearing your browser data removes everything Pawsy has stored. In a production deployment, cookies would be used for session management only, with your consent." },
  { icon: ShieldCheck, title: "How your information is used", text: "Pet profile details are used solely to personalise product recommendations within your browser. We do not sell, rent or share personal information with third parties." },
  { icon: Mail, title: "Marketing communications", text: "The newsletter form is a demonstration. Submitting your email address shows a success state but does not subscribe you to anything or store your address beyond the current page." },
  { icon: FileText, title: "Your rights", text: "You may access, correct or delete any information at any time by clearing your browser's local storage for this site. For questions about this policy, contact hello@pawsy.example." },
];

const terms = [
  { icon: FileText, title: "Use of this website", text: "Pawsy is a demonstration website template. By using it you agree to use it lawfully and not to attempt to disrupt, reverse engineer or misuse any part of the application." },
  { icon: ShieldCheck, title: "Orders & payments", text: "All orders, prices, discount codes and checkout flows are simulated. No goods are sold, shipped or delivered, and no payments are processed. Card details entered in the demo checkout are never transmitted or stored." },
  { icon: Cookie, title: "Subscriptions", text: "The subscription planner is a front-end demonstration. Selecting a frequency or saving a demo plan does not create a recurring charge or a binding agreement of any kind." },
  { icon: User, title: "Intellectual property", text: "All product names, imagery, articles and design elements in this template are provided for demonstration purposes. Pawsy and all related content may be customised under the licence granted with the template." },
  { icon: Mail, title: "Limitation of liability", text: "The website is provided 'as is' without warranties of any kind. The authors shall not be liable for any damages arising from its use. Pet care advice in the Journal is general information and not a substitute for veterinary guidance." },
];

export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const sections = kind === "privacy" ? privacy : terms;
  const title = kind === "privacy" ? "Privacy Policy" : "Terms & Conditions";
  return (
    <div className={container + " py-10 lg:py-14"}>
      <div className="mx-auto max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Legal</span>
        <h1 className="mt-2 text-4xl font-black text-teal sm:text-5xl">{title}</h1>
        <p className="mt-3 text-ink-soft">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
        <div className="mt-8 rounded-2xl bg-butter/60 p-4 text-sm text-teal">
          <strong>Please note:</strong> Pawsy is a front-end demonstration template. This {kind === "privacy" ? "privacy policy" : "document"} describes how the demo handles information and is not legal advice. Replace it with your own policies before launching a real store.
        </div>
        <div className="mt-8 space-y-6">
          {sections.map((s, i) => (
            <section key={s.title} className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8">
              <h2 className="flex items-center gap-3 text-xl font-extrabold text-teal">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-teal"><s.icon size={18} /></span>
                {i + 1}. {s.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
