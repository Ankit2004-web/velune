import { cakeCatalogItemSchema, type CakeCatalogItem, type CakeConfig } from "@/lib/validation/cake";

const themes = ["romantic-rose", "galaxy-wish", "pastel-dream"];

function cake(
  id: string,
  name: string,
  origin: string,
  description: string,
  image: string,
  alt: string,
  config: Omit<CakeConfig, "message" | "topper"> & { message?: string },
  candleTop = "52%",
): CakeCatalogItem {
  return {
    id,
    family: config.family,
    name,
    origin,
    description,
    image,
    anime: `/cakes/anime/${id}-anime.jpg`,
    candleTop,
    alt,
    premium: false,
    compatibleThemes: themes,
    defaultConfig: {
      message: "Happy Birthday",
      topper: id,
      ...config,
    },
  };
}

const base = {
  drip: false,
  sprinkles: false,
  fruit: false,
  flowers: false,
  candleStyle: "classic" as const,
  candleCount: 1,
  tiers: 1 as const,
};

const items: CakeCatalogItem[] = [
  cake(
    "chocolate-cake",
    "Chocolate Cake",
    "Widely celebrated",
    "Deep cocoa, silky chocolate ganache, and soft, decadent layers made for unforgettable celebrations.",
    "/cakes/chocolate-cake.jpg",
    "A round chocolate cake with glossy ganache and chocolate curls",
    { ...base, family: "chocolate", shape: "round", flavor: "chocolate", tiers: 2, frostingColor: "#4A2C1A", accentColor: "#2A1810", drip: true },
  ),
  cake(
    "vanilla-cake",
    "Vanilla Cake",
    "Widely celebrated",
    "Delicate vanilla sponge, soft whipped cream, and a timeless flavor that makes every moment sweeter.",
    "/cakes/vanilla-cake.jpg",
    "A vanilla layer cake with whipped cream and raspberries",
    { ...base, family: "classic-layer", shape: "round", flavor: "vanilla", tiers: 2, frostingColor: "#F6E2B8", accentColor: "#FFF8EE" },
  ),
  cake(
    "red-velvet",
    "Red Velvet Cake",
    "United States",
    "Velvety cocoa sponge layered with smooth cream cheese frosting and a beautiful touch of indulgence.",
    "/cakes/red-velvet-cake.jpg",
    "A red velvet cake with cream cheese frosting and crimson layers",
    { ...base, family: "classic-layer", shape: "round", flavor: "red-velvet", tiers: 2, frostingColor: "#8E2438", accentColor: "#F7F1EA" },
  ),
  cake(
    "carrot-cake",
    "Carrot Cake",
    "Widely celebrated",
    "Warm spices, tender carrot-rich sponge, and tangy cream cheese frosting in a comforting classic.",
    "/cakes/carrot-cake.jpg",
    "A carrot cake with cream cheese frosting and walnuts",
    { ...base, family: "classic-layer", shape: "round", flavor: "carrot", frostingColor: "#C4783A", accentColor: "#F7F1EA" },
  ),
  cake(
    "cheesecake",
    "Cheesecake",
    "Widely celebrated",
    "Rich, velvety creaminess with a buttery biscuit base and a beautifully smooth finish.",
    "/cakes/cheesecake.jpg",
    "A baked cheesecake with a biscuit crust",
    { ...base, family: "luxury", shape: "round", flavor: "cheese", frostingColor: "#F6E7C1", accentColor: "#C4A574" },
  ),
  cake(
    "black-forest",
    "Black Forest Cake",
    "Germany",
    "Chocolate sponge, airy whipped cream, and juicy cherries inspired by Germany’s beloved classic.",
    "/cakes/black-forest-cake.jpg",
    "A Black Forest cake with chocolate, cream, and cherries",
    { ...base, family: "chocolate", shape: "round", flavor: "cherry", tiers: 2, frostingColor: "#3B241C", accentColor: "#F7F1EA", fruit: true },
  ),
  cake(
    "tres-leches",
    "Tres Leches Cake",
    "Latin America",
    "Soft sponge soaked in three milks, topped with delicate cream for a wonderfully tender finish.",
    "/cakes/tres-leches-cake.jpg",
    "A tres leches cake with a milk-soaked sponge and cream topping",
    { ...base, family: "classic-layer", shape: "square", flavor: "milk", frostingColor: "#F8E7C8", accentColor: "#FFF8EE", drip: true },
  ),
  cake(
    "fruit-cake",
    "Fruit Cake",
    "Seasonal",
    "Bright seasonal fruit, soft sponge, and fresh cream for a light, refreshing celebration.",
    "/cakes/fruit-cake.jpg",
    "A cream cake topped with fresh strawberries",
    { ...base, family: "floral", shape: "round", flavor: "fruit", frostingColor: "#F7F1EA", accentColor: "#F64F91", fruit: true },
  ),
  cake(
    "matcha-cake",
    "Matcha Cake",
    "Japan",
    "Earthy Japanese matcha, delicate sponge, and smooth cream for a refined, modern treat.",
    "/cakes/matcha-cake.jpg",
    "A matcha layer cake with ivory cream and a dusting of tea",
    { ...base, family: "minimal", shape: "round", flavor: "matcha", tiers: 2, frostingColor: "#7D9A62", accentColor: "#F4F1E6" },
  ),
  cake(
    "mawa-cake",
    "Mawa Cake",
    "India",
    "A rich Indian classic with milk-solid richness, warm cardamom, and a delicate nutty finish.",
    "/cakes/mawa-cake.jpg",
    "A golden Indian mawa cake with pistachios and almonds",
    { ...base, family: "luxury", shape: "round", flavor: "spice", frostingColor: "#E2B15A", accentColor: "#8A5A2B" },
  ),
  cake(
    "pavlova",
    "Pavlova",
    "Australia and New Zealand",
    "A delicate crisp meringue shell, soft marshmallow-like center, and fresh fruit with cream.",
    "/cakes/pavlova.jpg",
    "A pavlova with cracked meringue, cream, and berries",
    { ...base, family: "minimal", shape: "round", flavor: "fruit", frostingColor: "#FFF8F2", accentColor: "#F64F91", fruit: true },
  ),
  cake(
    "kyiv-cake",
    "Kyiv Cake",
    "Ukraine",
    "A distinctive layered confection with crisp nut meringue, buttery cream, and delicate chocolate accents.",
    "/cakes/kyiv-cake.jpg",
    "A Kyiv cake with layered nut meringue and chocolate",
    { ...base, family: "chocolate", shape: "round", flavor: "chocolate", tiers: 3, frostingColor: "#F3E6C8", accentColor: "#6B3E2A" },
  ),
  cake(
    "dundee-cake",
    "Dundee Cake",
    "Scotland",
    "A traditional Scottish fruit cake finished with a beautiful arrangement of whole almonds.",
    "/cakes/dundee-cake.jpg",
    "A Dundee fruit cake with whole almonds arranged on top",
    { ...base, family: "classic-layer", shape: "round", flavor: "fruit", frostingColor: "#6B3A24", accentColor: "#F0D2A0", fruit: true },
  ),
  cake(
    "boterkoek",
    "Boterkoek",
    "Netherlands",
    "A rich Dutch butter cake with a delicate golden crust and a dense, tender almond-like crumb.",
    "/cakes/boterkoek.jpg",
    "A flat golden Dutch butter cake with a scored top",
    { ...base, family: "minimal", shape: "square", flavor: "almond", frostingColor: "#E6B15A", accentColor: "#F0D2A0" },
  ),
  cake(
    "sacher-torte",
    "Sacher-Torte",
    "Vienna",
    "A refined Viennese chocolate cake with a delicate apricot layer and a smooth dark chocolate glaze.",
    "/cakes/sacher-torte.jpg",
    "A Sacher-Torte with a dark chocolate glaze",
    { ...base, family: "chocolate", shape: "round", flavor: "chocolate", frostingColor: "#2A1810", accentColor: "#C45A2A", drip: true },
    "56%",
  ),
];

export const cakeCatalog = items.map((item) => cakeCatalogItemSchema.parse(item));

export function findCatalogCake(cake: Pick<CakeConfig, "topper" | "frostingColor">) {
  return cakeCatalog.find(
    (item) => item.defaultConfig.topper === cake.topper && item.defaultConfig.frostingColor === cake.frostingColor,
  );
}
