// Static product catalog - replaces the MongoDB `candies` collection.
// Field names and _id values are preserved verbatim from the database:
// image filenames in public/product-images/ are built from _id, and
// customers have carts in localStorage referencing these ids.

const catalog = [
  {
    _id: "68016854f998fecb9389ef9d",
    name: "Gushers",
    description: "Little pockets of fruity explosion, now taken to the next level. Our chamoy-drenched Gushers burst with juice, spice, and tang in every chewy bite — it's like fireworks for your taste buds.",
    price: "price_1ReSEUK9J2aQKpCkERn7RD9a",
    price_amount: 7.99,
  },
  {
    _id: "6801686af998fecb9389ef9f",
    name: "Peach Rings",
    description: "Juicy peach flavor meets fiery flair. These soft, sweet rings are bathed in chamoy and spices, balancing bold heat with mellow fruitiness for a smooth but spicy ride.",
    price: "price_1ReSFrK9J2aQKpCkPzZB9HmT",
    price_amount: 6.99,
  },
  {
    _id: "68016875f998fecb9389efa1",
    name: "Watermelon Rings",
    description: "Imagine a juicy summer watermelon slice — now imagine it drenched in zesty chamoy and chili. These watermelon rings are a flavor twist you didn’t know you needed.",
    price: "price_1ReSGGK9J2aQKpCkAq9YURJw",
    price_amount: 6.99,
  },
  {
    _id: "68016884f998fecb9389efa3",
    name: "Gummy Worms",
    description: "These squiggly, wiggly worms just got a major glow-up. Drenched in chamoy and dusted with spices, they squirm with sweet, sour, and spicy flavor that creeps up on you—in the best way possible.",
    price: "price_1ReSGyK9J2aQKpCk92KLxIGT",
    price_amount: 6.99,
  },
  {
    _id: "68016889f998fecb9389efa5",
    name: "Gummy Bears",
    description: "Cute, but with a kick. These classic gummy bears take on a wild side after their chamoy spa treatment, delivering a tangy surprise with every chewy bear hug.",
    price: "price_1ReSHUK9J2aQKpCk653QmgyW",
    price_amount: 6.99,
  },
  {
    _id: "680168a8f998fecb9389efa7",
    name: "Sour Patch Kids",
    description: "First they’re sour, then they’re spicy. These mischief-makers are drenched in chamoy and dusted with chili, turning every bite into a bold flavor rollercoaster.",
    price: "price_1ReSHsK9J2aQKpCkujB4xzaZ",
    price_amount: 6.99,
  },
  {
    _id: "680168aff998fecb9389efa9",
    name: "Sour Patch Watermelon",
    description: "These aren’t your average sour slices. The iconic watermelon Sour Patch gets a Mexican candy makeover — juicy, sour, spicy, and impossible to put down.",
    price: "price_1ReSIlK9J2aQKpCk53AHb7HQ",
    price_amount: 6.99,
  },
  {
    _id: "680168c6f998fecb9389efab",
    name: "Gummy Mangos",
    description: "Tropical mango flavor soaked in chamoy goodness. These chewy treats hit with a mellow sweetness and end with a spicy zing — like a beach day with a twist.",
    price: "price_1ReSJ2K9J2aQKpCkWMzvjqaG",
    price_amount: 6.99,
  },
  {
    _id: "680168cdf998fecb9389efad",
    name: "Gummy Sharks",
    description: "Sink your teeth into danger — sweet, fruity sharks that swim in a sea of chamoy and chili powder. It’s an ocean of heat, sugar, and sour.",
    price: "price_1ReSJIK9J2aQKpCkjuxD2aqT",
    price_amount: 6.99,
  },
  {
    _id: "680168dbf998fecb9389efaf",
    name: "Nerd Clusters",
    description: "Crunchy, chewy, spicy, sweet — Nerd Clusters covered in chamoy and chili are total sensory overload. Tangy on the outside, juicy in the middle, and addictively bold.",
    price: "price_1ReSJeK9J2aQKpCku4IaecA8",
    price_amount: 7.99,
  },
  {
    _id: "680168f4f998fecb9389efb1",
    name: "Rainbow Sour Belts",
    description: "Strips of rainbow magic tangled in chamoy and spice. Each belt packs a punch of color, fruitiness, and fire — perfect for pulling apart or devouring all at once.",
    price: "price_1ReSJzK9J2aQKpCkQ9WuOXuo",
    price_amount: 6.99,
  },
  {
    _id: "680168fcf998fecb9389efb3",
    name: "Strawberry Sour Belts",
    description: "Bright strawberry flavor with a bold twist. These sour belts are sweet at heart but bring a layer of chili and chamoy heat that keeps your tongue guessing.",
    price: "price_1ReSKSK9J2aQKpCkAcgTv3GJ",
    price_amount: 6.99,
  },
];

export default catalog;
