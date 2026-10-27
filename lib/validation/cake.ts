import { z } from "zod";

export const cakeFamilySchema = z.enum([
  "classic-layer",
  "chocolate",
  "strawberry",
  "heart",
  "galaxy",
  "floral",
  "minimal",
  "luxury",
  "rainbow",
  "cupcake-tower",
  "photo-cake",
  "custom",
]);

export const cakeShapeSchema = z.enum(["round", "square", "heart", "tall", "tiered"]);

export const cakeFlavorSchema = z.enum([
  "vanilla",
  "chocolate",
  "strawberry",
  "red-velvet",
  "rainbow",
  "carrot",
  "cheese",
  "matcha",
  "chai",
  "lavender",
  "lemon",
  "mango",
  "pineapple",
  "coconut",
  "milk",
  "cherry",
  "almond",
  "spice",
  "fruit",
]);

export const candleStyleSchema = z.enum(["numeric", "classic", "sparkler", "themed"]);

export const cakeConfigSchema = z.object({
  family: cakeFamilySchema,
  shape: cakeShapeSchema,
  flavor: cakeFlavorSchema,
  tiers: z.number().int().min(1).max(3),
  frostingColor: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  accentColor: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  drip: z.boolean(),
  sprinkles: z.boolean(),
  fruit: z.boolean(),
  flowers: z.boolean(),
  topper: z.string().max(40),
  message: z.string().max(48),
  candleStyle: candleStyleSchema,
  candleCount: z.number().int().min(0).max(99),
});

export const cakeCatalogItemSchema = z.object({
  id: z.string().min(1),
  family: cakeFamilySchema,
  name: z.string().min(1),
  description: z.string().min(1),
  origin: z.string().min(1),
  image: z.string().min(1),
  anime: z.string().min(1),
  candleTop: z.string().min(1),
  alt: z.string().min(1),
  defaultConfig: cakeConfigSchema,
  premium: z.boolean(),
  compatibleThemes: z.array(z.string().min(1)),
});

export type CakeFamily = z.infer<typeof cakeFamilySchema>;
export type CakeConfig = z.infer<typeof cakeConfigSchema>;
export type CakeCatalogItem = z.infer<typeof cakeCatalogItemSchema>;
