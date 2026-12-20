import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dog, Cat, Rabbit, Bird, Camera, Pencil, Trash2, Plus, Heart, Cake, Sparkles, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { container, SectionHeading, Tag } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Overlay";
import { Field, Input, Select, Textarea, EmptyState } from "@/components/ui/Forms";
import { ProductCard } from "@/components/product/ProductCard";
import { dietaryOptions } from "@/context/StoreContext";
import { useStore } from "@/context/StoreContext";
import { dietaryLabels } from "@/data/products";
import { categoryBySlug, categories } from "@/data/categories";
import type { CategorySlug, Pet, PetType } from "@/data/types";
import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/format";
import heroImg from "@/assets/hero.jpg";

const petIcons: Record<PetType, typeof Dog> = { dog: Dog, cat: Cat, "small-pet": Rabbit, bird: Bird };
const petColors: Record<PetType, string> = { dog: "#F3B23F", cat: "#FF806B", "small-pet": "#2E8B6A", bird: "#6C8EAD" };

async function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const size = 240;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d")!;
      const s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function PetForm({ initial, onSave, onClose }: { initial?: Pet | null; onSave: (pet: Omit<Pet, "id">) => void; onClose: () => void }) {
  const [form, setForm] = useState<Omit<Pet, "id">>({
    name: initial?.name ?? "",
    type: initial?.type ?? "dog",
    breed: initial?.breed ?? "",
    ageYears: initial?.ageYears ?? 1,
    ageMonths: initial?.ageMonths ?? 0,
    birthday: initial?.birthday ?? "",
    favoriteCategory: initial?.favoriteCategory ?? "",
    dietary: initial?.dietary ?? [],
    photo: initial?.photo,
    notes: initial?.notes ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please give your pet a name.";
    if (!form.breed.trim()) e.breed = "Breed or mix helps us recommend better.";
    if (form.ageYears < 0 || form.ageYears > 40) e.ageYears = "Enter a valid age.";
    return e;
  };

  return (
    <Modal open onClose={onClose} className="sm:max-w-2xl">
      <div className="p-6 sm:p-8">
        <h2 className="pr-10 font-display text-2xl font-extrabold text-teal">{initial ? `Edit ${initial.name}'s profile` : "Create a pet profile"}</h2>
        <p className="mt-1 text-sm text-ink-soft">Stored only in your browser. We use it to tailor product recommendations.</p>
        <form
          className="mt-6 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            const errs = validate();
            setErrors(errs);
            if (Object.keys(errs).length === 0) onSave(form);
          }}
        >
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => fileRef.current?.click()} className="group relative h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-full ring-2 ring-mint" aria-label="Upload photo">
              {form.photo ? <img src={form.photo} alt={form.name || "Pet"} className="h-full w-full object-cover" /> : <span className="flex h-full w-full items-center justify-center bg-mint text-teal">{(() => { const I = petIcons[form.type]; return <I size={30} />; })()}</span>}
              <span className="absolute inset-0 flex items-center justify-center bg-teal-deep/50 opacity-0 transition group-hover:opacity-100"><Camera size={18} className="text-white" /></span>
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (f) set({ photo: await resizeImage(f) }); }} />
            <div className="flex-1">
              <Field label="Pet name" required error={errors.name}>
                <Input value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="Bella" invalid={!!errors.name} />
              </Field>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Pet type" required>
              <Select value={form.type} onChange={(e) => set({ type: e.target.value as PetType })}>
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="small-pet">Small pet (rabbit, hamster, guinea pig)</option>
                <option value="bird">Bird</option>
              </Select>
            </Field>
            <Field label="Breed" required error={errors.breed}>
              <Input value={form.breed} onChange={(e) => set({ breed: e.target.value })} placeholder="Golden Retriever" invalid={!!errors.breed} />
            </Field>
            <Field label="Age" hint="Years and months">
              <div className="grid grid-cols-2 gap-2">
                <Input type="number" min={0} max={40} value={form.ageYears} onChange={(e) => set({ ageYears: +e.target.value })} />
                <Input type="number" min={0} max={11} value={form.ageMonths} onChange={(e) => set({ ageMonths: +e.target.value })} />
              </div>
            </Field>
            <Field label="Birthday">
              <Input type="date" value={form.birthday} onChange={(e) => set({ birthday: e.target.value })} />
            </Field>
            <Field label="Favorite category">
              <Select value={form.favoriteCategory} onChange={(e) => set({ favoriteCategory: e.target.value as CategorySlug | "" })}>
                <option value="">No favorite yet</option>
                {categories.filter((c) => ["food-treats", "toys-play", "beds-furniture", "grooming", "collars-accessories"].includes(c.slug)).map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </Select>
            </Field>
          </div>
          <Field label="Dietary preferences" hint="Select any that apply">
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map((d) => {
                const active = form.dietary.includes(d.value);
                return (
                  <button type="button" key={d.value} onClick={() => set({ dietary: active ? form.dietary.filter((x) => x !== d.value) : [...form.dietary, d.value] })} className={cn("cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition", active ? "border-teal bg-teal text-white" : "border-line bg-white text-ink hover:border-teal hover:text-teal")}>
                    {active && <Check size={13} className="mr-1 inline -translate-y-0.5" />}
                    {d.label}
                  </button>
                );
              })}
            </div>
          </Field>
          <Field label="Notes" hint="Anything else we should know?">
            <Textarea value={form.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="Loves squeaky toys, allergic to chicken…" className="min-h-[80px]" />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" icon={<Check size={16} />}>{initial ? "Save changes" : "Create profile"}</Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

function daysToBirthday(iso: string) {
  const b = new Date(iso);
  if (Number.isNaN(b.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), b.getMonth(), b.getDate());
  if (next < today) next = new Date(now.getFullYear() + 1, b.getMonth(), b.getDate());
  return Math.round((next.getTime() - today.getTime()) / 86400000);
}

export default function PetProfilesPage() {
  const { pets, activePet, setActivePet, addPet, updatePet, removePet, recommendForPet } = useStore();
  const [formOpen, setFormOpen] = useState<null | "new" | Pet>(null);
  const [confirmDelete, setConfirmDelete] = useState<Pet | null>(null);
  const recs = recommendForPet(activePet, 8);

  return (
    <div className={container + " py-10 lg:py-14"}>
      <div className="relative mb-10 overflow-hidden rounded-[32px] shadow-card">
        <img src={heroImg} alt="" className="h-[220px] w-full object-cover sm:h-[280px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center p-7 sm:p-12">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-text">Pet profiles</span>
          <h1 className="mt-2 max-w-md text-4xl font-black text-teal sm:text-5xl">Recommendations as unique as your pet</h1>
          <p className="mt-3 max-w-md text-ink-soft">Create a profile for every pet in your home and we'll tailor picks to their age, favorite things and dietary needs.</p>
          <Button className="mt-6 w-fit" icon={<Plus size={16} />} onClick={() => setFormOpen("new")}>Add a pet</Button>
        </div>
      </div>

      {pets.length === 0 ? (
        <EmptyState
          icon={<Heart size={34} />}
          title="No pet profiles yet"
          text="Create your first profile to unlock personalised recommendations, birthday reminders and faster re-orders."
          action={{ to: "", label: "" }}
          className="hidden"
        />
      ) : null}
      {pets.length === 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            [Dog, "Dogs", "From puppies to seniors, food and gear matched to their age and energy."],
            [Cat, "Cats", "Picks that respect feline instincts — and your sofa."],
            [Rabbit, "Small pets & birds", "Hay, hideouts, seed mixes and foraging toys sized just right."],
          ].map(([I, t, s]) => {
            const Icon = I as typeof Dog;
            return (
              <button key={t as string} onClick={() => setFormOpen("new")} className="group cursor-pointer rounded-3xl bg-white p-6 text-left shadow-card ring-1 ring-black/[0.03] transition hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal transition group-hover:bg-teal group-hover:text-white"><Icon size={24} /></span>
                <h3 className="mt-4 text-lg font-extrabold text-teal">{t as string}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s as string}</p>
              </button>
            );
          })}
        </div>
      )}

      {pets.length > 0 && (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {pets.map((p) => {
                const Icon = petIcons[p.type];
                const isActive = activePet?.id === p.id;
                return (
                  <motion.article key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className={cn("relative flex flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-card ring-1 transition", isActive ? "ring-2 ring-coral shadow-lift" : "ring-black/[0.03]")}>
                    {isActive && <span className="absolute top-4 right-4 rounded-full bg-coral px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Active</span>}
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-4 ring-mint">
                        {p.photo ? <img src={p.photo} alt={p.name} className="h-full w-full object-cover" /> : <span className="flex h-full w-full items-center justify-center text-white" style={{ background: petColors[p.type] }}><Icon size={28} /></span>}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-xl font-extrabold text-teal">{p.name}</h3>
                        <p className="truncate text-sm text-ink-soft">{p.breed}</p>
                        <p className="text-xs font-bold text-ink-soft">
                          {p.ageYears}y {p.ageMonths}m · {p.type === "small-pet" ? "Small pet" : p.type[0].toUpperCase() + p.type.slice(1)}
                        </p>
                      </div>
                    </div>
                    <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl bg-cream p-3">
                        <dt className="flex items-center gap-1 text-xs text-ink-soft"><Cake size={13} /> Birthday</dt>
                        <dd className="mt-0.5 font-semibold text-ink">
                          {p.birthday ? formatDate(p.birthday) : "—"}
                          {p.birthday && daysToBirthday(p.birthday) !== null && daysToBirthday(p.birthday)! <= 30 && (
                            <span className="mt-1 block rounded-full bg-butter px-2 py-0.5 text-center text-[10px] font-bold text-teal">
                              {daysToBirthday(p.birthday) === 0 ? "Birthday today!" : `Birthday in ${daysToBirthday(p.birthday)} days`}
                            </span>
                          )}
                        </dd>
                      </div>
                      <div className="rounded-2xl bg-cream p-3">
                        <dt className="flex items-center gap-1 text-xs text-ink-soft"><Star size={13} /> Favorite</dt>
                        <dd className="mt-0.5 font-semibold text-ink">{p.favoriteCategory ? categoryBySlug(p.favoriteCategory)?.name : "—"}</dd>
                      </div>
                    </dl>
                    {p.dietary.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.dietary.map((d) => (
                          <Tag key={d} className="bg-mint text-teal">{dietaryLabels[d]}</Tag>
                        ))}
                      </div>
                    )}
                    {p.notes && <p className="mt-3 line-clamp-2 text-xs text-ink-soft">“{p.notes}”</p>}
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                      {!isActive && (
                        <Button size="sm" variant="secondary" onClick={() => setActivePet(p.id)} icon={<Sparkles size={14} />}>Show picks</Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => setFormOpen(p)} icon={<Pencil size={14} />}>Edit</Button>
                      <button onClick={() => setConfirmDelete(p)} className="ml-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink-soft transition hover:bg-coral/10 hover:text-danger" aria-label={`Delete ${p.name}`}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
            <button onClick={() => setFormOpen("new")} className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-line bg-white/60 p-6 text-center transition hover:border-coral hover:bg-coral/5">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-butter text-teal"><Plus size={24} /></span>
              <span className="font-display text-lg font-extrabold text-teal">Add another pet</span>
              <span className="text-sm text-ink-soft">Dogs, cats, small pets and birds all welcome.</span>
            </button>
          </div>

          <section className="mt-16">
            <SectionHeading eyebrow={activePet ? `Personalised for ${activePet.name}` : "Popular picks"} title={activePet ? `Picked for ${activePet.name}` : "Our favourites"} subtitle={activePet ? `Based on ${activePet.name}'s profile: ${activePet.breed}, ${activePet.ageYears} year${activePet.ageYears === 1 ? "" : "s"} old${activePet.favoriteCategory ? `, loves ${categoryBySlug(activePet.favoriteCategory)?.name.toLowerCase()}` : ""}.` : "Create a profile to see personalised picks."} action={{ to: "/shop", label: "Shop everything" }} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {recs.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        </>
      )}

      <AnimatePresence>
        {formOpen && (
          <PetForm
            initial={formOpen === "new" ? null : formOpen}
            onClose={() => setFormOpen(null)}
            onSave={(pet) => {
              if (formOpen === "new") addPet(pet);
              else updatePet({ ...(formOpen as Pet), ...pet });
              setFormOpen(null);
            }}
          />
        )}
      </AnimatePresence>
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} className="sm:max-w-md">
        <div className="p-6 sm:p-8">
          <h2 className="pr-10 text-2xl font-extrabold text-teal">Remove {confirmDelete?.name}'s profile?</h2>
          <p className="mt-2 text-sm text-ink-soft">This only removes the profile from this browser. Your wishlist and bag are not affected.</p>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirmDelete(null)}>Keep profile</Button>
            <Button variant="dark" onClick={() => { if (confirmDelete) removePet(confirmDelete.id); setConfirmDelete(null); }}>Remove profile</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
