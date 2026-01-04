import { MenuItem, Category } from "../types";

// Imágenes de ejemplo (deberás agregar tus propias imágenes)
const dragonRoll = require("../assets/product-dragon-roll.jpg");
const salmonNigiri = require("../assets/product-salmon-nigiri.jpg");
const tunaSashimi = require("../assets/product-tuna-sashimi.jpg");
const spicyTuna = require("../assets/product-spicy-tuna.jpg");
const californiaRoll = require("../assets/product-california-roll.jpg");
const edamame = require("../assets/product-edamame.jpg");
const misoSoup = require("../assets/product-miso-soup.jpg");

export const categories: Category[] = [
  { id: "rolls", name: "Rollos", icon: "🍣" },
  { id: "nigiri", name: "Nigiri", icon: "🍱" },
  { id: "sashimi", name: "Sashimi", icon: "🐟" },
  { id: "entradas", name: "Entradas", icon: "🥗" },
  { id: "bebidas", name: "Bebidas", icon: "🍵" },
  { id: "combos", name: "Combos", icon: "🎁" },
];

export const menuItems: MenuItem[] = [
  {
    id: "dragon-roll",
    name: "Dragon Roll",
    description: "Anguila glaseada, aguacate cremoso, pepino fresco. Cubierto con tobiko y salsa unagi.",
    price: 28500,
    image: dragonRoll,
    category: "rolls",
    badge: "popular",
    customizations: {
      sauces: ["Salsa Unagi", "Spicy Mayo", "Salsa Ponzu"],
      toppings: ["Extra Tobiko", "Cebollín", "Sésamo"],
    },
  },
  {
    id: "spicy-tuna",
    name: "Spicy Tuna Roll",
    description: "Atún picante con sriracha, tempura crujiente y mayonesa especiada.",
    price: 25000,
    image: spicyTuna,
    category: "rolls",
    badge: "new",
    spiceLevel: 2,
    customizations: {
      sauces: ["Extra Sriracha", "Spicy Mayo", "Sin picante"],
      toppings: ["Tempura flakes", "Cebollín", "Jalapeño"],
    },
  },
  {
    id: "california-roll",
    name: "California Roll",
    description: "Cangrejo, aguacate maduro y pepino. Cubierto con tobiko naranja.",
    price: 32000,
    image: californiaRoll,
    category: "rolls",
    customizations: {
      proteins: ["Cangrejo real", "Surimi", "Camarón"],
      sauces: ["Salsa de soya", "Spicy mayo"],
      toppings: ["Extra aguacate", "Tobiko", "Sésamo"],
    },
  },
  {
    id: "salmon-nigiri",
    name: "Salmon Nigiri",
    description: "Salmón fresco del Atlántico sobre arroz de sushi perfectamente sazonado. 2 piezas.",
    price: 28000,
    image: salmonNigiri,
    category: "nigiri",
    badge: "popular",
  },
  {
    id: "tuna-sashimi",
    name: "Tuna Sashimi",
    description: "Cortes premium de atún rojo, servido con daikon y shiso. 6 piezas.",
    price: 45000,
    image: tunaSashimi,
    category: "sashimi",
  },
  {
    id: "edamame",
    name: "Edamame",
    description: "Vainas de soya al vapor con sal marina y un toque de aceite de sésamo.",
    price: 15000,
    image: edamame,
    category: "entradas",
  },
  {
    id: "miso-soup",
    name: "Sopa Miso",
    description: "Caldo tradicional de miso con tofu sedoso, wakame y cebollín fresco.",
    price: 12000,
    image: misoSoup,
    category: "entradas",
  },
];

export const proteins = ["Salmón", "Atún", "Anguila", "Camarón", "Cangrejo", "Pulpo"];
export const sauces = ["Salsa Unagi", "Spicy Mayo", "Ponzu", "Salsa de Soya", "Sriracha"];
export const toppings = ["Tobiko", "Aguacate Extra", "Cebollín", "Sésamo", "Tempura Flakes", "Jalapeño"];
export const spiceLevels = ["Sin picante", "Suave", "Medio", "Picante", "Muy Picante"];
