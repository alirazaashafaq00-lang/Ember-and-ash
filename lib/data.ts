import { MenuItem, Testimonial } from "@/types";

export const menuItems: MenuItem[] = [
  {
    id: "s1",
    name: "Charred Corn Bhutta",
    description: "Coal-roasted corn, smoked butter, chilli-lime salt",
    price: 320,
    category: "Starters",
  },
  {
    id: "s2",
    name: "Tandoor Prawns",
    description: "Kokum-marinated tiger prawns, curry leaf oil",
    price: 620,
    category: "Starters",
  },
  {
    id: "s3",
    name: "Smoked Beet Tartare",
    description: "Ember-roasted beets, walnut, whipped chevre",
    price: 380,
    category: "Starters",
  },
  {
    id: "f1",
    name: "Whole Tandoori Pomfret",
    description: "Wood-fired, ajwain marinade, burnt lemon",
    price: 980,
    category: "From the Fire",
  },
  {
    id: "f2",
    name: "Applewood Lamb Chops",
    description: "Six-hour marinade, mint-charcoal chutney",
    price: 1240,
    category: "From the Fire",
    tags: ["Chef's pick"],
  },
  {
    id: "f3",
    name: "Fire-Licked Cauliflower",
    description: "Whole roasted, peanut-chilli oil, curry leaves",
    price: 460,
    category: "From the Fire",
  },
  {
    id: "m1",
    name: "Smoked Butter Chicken",
    description: "Dum-smoked overnight, kasuri methi, black cardamom",
    price: 720,
    category: "Mains",
  },
  {
    id: "m2",
    name: "Ash Gourd & Truffle Risotto",
    description: "Charred ash gourd, black truffle, aged parmesan",
    price: 820,
    category: "Mains",
  },
  {
    id: "m3",
    name: "Mangalorean Fish Curry",
    description: "Catch of the day, kokum, coconut, byadgi chilli",
    price: 860,
    category: "Mains",
  },
  {
    id: "d1",
    name: "Burnt Honey Kulfi",
    description: "Saffron kulfi, smoked honey, toasted pistachio",
    price: 340,
    category: "Desserts",
  },
  {
    id: "d2",
    name: "Charcoal Chocolate Tart",
    description: "Dark chocolate ganache, activated charcoal shell",
    price: 380,
    category: "Desserts",
  },
  {
    id: "dr1",
    name: "Smoked Old Fashioned",
    description: "Bourbon, applewood smoke, orange bitters",
    price: 650,
    category: "Drinks",
  },
  {
    id: "dr2",
    name: "Kokum Fire Cooler",
    description: "Kokum, ginger, soda, chilli-salt rim",
    price: 280,
    category: "Drinks",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Every plate at Ember & Ash still smells faintly of the fire it came from. The lamb chops alone are worth the drive to Bandra.",
    author: "Rhea Kapadia",
    context: "Mumbai Mirror",
  },
  {
    id: "t2",
    quote:
      "It's rare to find a kitchen this disciplined about one idea. Nothing on the menu forgets it was cooked over embers.",
    author: "Arjun Mehta",
    context: "Condé Nast Traveller",
  },
  {
    id: "t3",
    quote:
      "The pomfret came to the table still ticking with heat. Booked our next table before we'd finished dessert.",
    author: "Priya & Rohan",
    context: "Regulars since 2023",
  },
];

export const restaurantInfo = {
  name: "Ember & Ash",
  tagline: "A wood-fire kitchen in Bandra",
  address: "14 Chapel Road, Bandra West, Mumbai 400050",
  phone: "+91 98200 11234",
  email: "table@emberandash.in",
  hours: [
    { day: "Tue – Fri", time: "6:00 PM – 12:30 AM" },
    { day: "Sat – Sun", time: "1:00 PM – 12:30 AM" },
    { day: "Monday", time: "Closed" },
  ],
};
