// To add or change a candy, edit this list and put its photo in public/images/candies/<slug>.webp.
// legacyId keeps old /product/<id> links working; new candies do not need one.
const products = [
  {
    slug: "gushers",
    legacyId: "68016854f998fecb9389ef9d",
    name: "Gushers",
    description:
      "Little pockets of fruity explosion, now taken to the next level. Our chamoy-drenched Gushers burst with juice, spice, and tang in every chewy bite — it's like fireworks for your taste buds.",
  },
  {
    slug: "peach-rings",
    legacyId: "6801686af998fecb9389ef9f",
    name: "Peach Rings",
    description:
      "Juicy peach flavor meets fiery flair. These soft, sweet rings are bathed in chamoy and spices, balancing bold heat with mellow fruitiness for a smooth but spicy ride.",
  },
  {
    slug: "watermelon-rings",
    legacyId: "68016875f998fecb9389efa1",
    name: "Watermelon Rings",
    description:
      "Imagine a juicy summer watermelon slice — now imagine it drenched in zesty chamoy and chili. These watermelon rings are a flavor twist you didn’t know you needed.",
  },
  {
    slug: "gummy-worms",
    legacyId: "68016884f998fecb9389efa3",
    name: "Gummy Worms",
    description:
      "These squiggly, wiggly worms just got a major glow-up. Drenched in chamoy and dusted with spices, they squirm with sweet, sour, and spicy flavor that creeps up on you—in the best way possible.",
  },
  {
    slug: "sour-patch-watermelon",
    legacyId: "680168aff998fecb9389efa9",
    name: "Sour Patch Watermelon",
    description:
      "These aren’t your average sour slices. The iconic watermelon Sour Patch gets a Mexican candy makeover — juicy, sour, spicy, and impossible to put down.",
  },
  {
    slug: "rainbow-sour-belts",
    legacyId: "680168f4f998fecb9389efb1",
    name: "Rainbow Sour Belts",
    description:
      "Strips of rainbow magic tangled in chamoy and spice. Each belt packs a punch of color, fruitiness, and fire — perfect for pulling apart or devouring all at once.",
  },
  {
    slug: "nerd-clusters",
    legacyId: "680168dbf998fecb9389efaf",
    name: "Nerd Clusters",
    description:
      "Crunchy, chewy, spicy, sweet — Nerd Clusters covered in chamoy and chili are total sensory overload. Tangy on the outside, juicy in the middle, and addictively bold.",
  },
  {
    slug: "gummy-mangos",
    legacyId: "680168c6f998fecb9389efab",
    name: "Gummy Mangos",
    description:
      "Tropical mango flavor soaked in chamoy goodness. These chewy treats hit with a mellow sweetness and end with a spicy zing — like a beach day with a twist.",
  },
  {
    slug: "sour-patch-kids",
    legacyId: "680168a8f998fecb9389efa7",
    name: "Sour Patch Kids",
    description:
      "First they’re sour, then they’re spicy. These mischief-makers are drenched in chamoy and dusted with chili, turning every bite into a bold flavor rollercoaster.",
  },
  {
    slug: "gummy-sharks",
    legacyId: "680168cdf998fecb9389efad",
    name: "Gummy Sharks",
    description:
      "Sink your teeth into danger — sweet, fruity sharks that swim in a sea of chamoy and chili powder. It’s an ocean of heat, sugar, and sour.",
  },
  {
    slug: "gummy-bears",
    legacyId: "68016889f998fecb9389efa5",
    name: "Gummy Bears",
    description:
      "Cute, but with a kick. These classic gummy bears take on a wild side after their chamoy spa treatment, delivering a tangy surprise with every chewy bear hug.",
  },
  {
    slug: "strawberry-sour-belts",
    legacyId: "680168fcf998fecb9389efb3",
    name: "Strawberry Sour Belts",
    description:
      "Bright strawberry flavor with a bold twist. These sour belts are sweet at heart but bring a layer of chili and chamoy heat that keeps your tongue guessing.",
  },
];

export const imageFor = (product) => `/images/candies/${product.slug}.webp`;

export const findBySlug = (slug) => products.find((p) => p.slug === slug);

export const findByLegacyId = (id) =>
  products.find((p) => p.legacyId !== undefined && p.legacyId === id);

export default products;
