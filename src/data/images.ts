// Locally bundled imagery (compressed WebP, inlined into the single-file build).
// Every key product / category / article image ships with the app so the site is
// complete even without a network connection. Higher-resolution versions are
// fetched lazily by `ProductImage hd` when the user is online.
const files = import.meta.glob("../assets/pexels/*.webp", { eager: true, import: "default" }) as Record<string, string>;

const localById: Record<string, string> = {};
const idByLocal: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/(\d+)\.webp$/);
  if (m) {
    localById[m[1]] = url;
    idByLocal[url] = m[1];
  }
}

export const remote = (id: number | string, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/** Local bundled image when available, otherwise the remote source. */
export const px = (id: number, w = 800) => localById[String(id)] ?? remote(id, w);

export const hi = (id: number) => remote(id, 1400);

/** Returns a higher-resolution URL for a bundled (or remote) Pexels image, or null. */
export function hdFor(src: string): string | null {
  const id = idByLocal[src];
  if (id) return remote(id, 1200);
  if (src.startsWith("https://images.pexels.com")) return src.replace(/w=\d+/, "w=1200");
  return null;
}

export const isBundled = (src: string) => !!idByLocal[src];

export const petImages = {
  dog: px(28914761),
  cat: px(39354385),
  "small-pet": px(28749492),
  bird: px(29155184),
};

export const lifestyle = {
  womanShiba: px(3171459),
  sofa: px(13759826),
  reading: px(10117512),
  working: px(8498514),
  pug: px(7788884),
  stroking: px(5256090),
  husky: px(5426970),
  hug: px(5256181),
  kneeling: px(27564627),
  feedingPuppy: px(8057561),
};

export const misc = {
  goldenPuppy: px(5763578),
  borderCollieRun: px(32355795),
  kittens: px(7179371),
  catInBag: px(16196268),
  devonWindow: px(35438605),
  whiteCatBlueEyes: px(12713649),
  hamsterHouse: px(3362697),
  rabbitsHay: px(39784881),
  macaws: px(29155184),
  labrador: px(35864648),
  groomer: px(19145879),
  bath: px(1436139),
};
