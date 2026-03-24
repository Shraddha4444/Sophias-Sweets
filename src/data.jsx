import { menuItems } from './menuData';

// --- REVIEWS ---
export const reviews = [
  {
    id: 1,
    name: "Michael Scofield.",
    text: "The Velvet Strawberry cake was the highlight of my wedding! Absolutely stunning.",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 2,
    name: "Rick Grimes.",
    text: "I usually don't like sweets, but the Dark Truffle changed my mind. Rich but not too sugary.",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 3,
    name: "Aamir Khan.",
    text: "Ordered a custom batch for my office party. They were gone in 10 minutes!",
    rating: "⭐⭐⭐⭐⭐"
  }
];

// --- TEAM ---
export const team = [
  {
    id: 1,
    name: "Sophia M.",
    role: "Founder & Head Baker",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "James D.",
    role: "Pastry Chef",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Elena R.",
    role: "Cake Artist",
    image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?q=80&w=1000&auto=format&fit=crop"
  }
];

// --- FAQ ---
export const faqs = [
  {
    id: 1,
    question: "Do you offer gluten-free options?",
    answer: "Yes! We have a dedicated gluten-free section in our menu. We use almond and coconut flour substitutes."
  },
  {
    id: 2,
    question: "How far in advance should I order?",
    answer: "For standard cakes, 24 hours is enough. For custom wedding cakes, we recommend at least 2 weeks notice."
  },
  {
    id: 3,
    question: "Do you deliver to the suburbs?",
    answer: "We currently deliver within a 15-mile radius of the city center. Pickup is always free!"
  }
];

// --- RECIPES (Using images from menuData) ---
export const recipes = [
  {
    id: 1,
    title: "THE SECRET TO FLUFFY SPONGES",
    date: "Oct 12, 2026",
    image: menuItems[0].image, // Using Strawberry Cake image
    desc: "Why room temperature eggs are the game-changer you didn't know you needed.",
    content: [
      "It is a question I get asked almost every day: 'Why did my sponge cake collapse?' The answer is usually hiding in your fridge. Baking is chemistry, and temperature is the most critical variable.",
      "Cold eggs do not whip. When egg whites are cold, their protein bonds are tight, meaning they can't trap air bubbles efficiently. Room temperature eggs, however, whip up to significantly greater volume, creating that cloud-like texture we all crave.",
      "If you forget to take them out early, don't panic. Simply pop your eggs into a bowl of warm (not hot!) water for 5 minutes before cracking. This simple trick ensures a rise that is tall, even, and incredibly fluffy every single time."
    ],
    ingredients: ["4 Large Eggs (Room Temp)", "200g Caster Sugar", "200g Self-Raising Flour", "1 tsp Vanilla Bean Paste"]
  },
  {
    id: 2,
    title: "VEGAN BAKING 101",
    date: "Nov 05, 2026",
    image: menuItems[4].image, // Using Vegan Cake image
    desc: "How we create rich, moist textures without using a single drop of dairy.",
    content: [
      "People think vegan cakes are dry or dense, but that is a total myth. In fact, removing eggs often pushes us to use ingredients that keep cakes softer for longer.",
      "The secret isn't fancy substitutes, but simple chemistry. We combine plant-based milk (like almond or soy) with a splash of apple cider vinegar. This immediately curdles the milk to create a vegan 'buttermilk' that reacts instantly with baking soda.",
      "This reaction creates thousands of tiny bubbles, giving the cake a lift that rivals any egg-based sponge. Pair that with high-quality oil instead of butter for moisture, and you have a crumb so tender, no one will believe it is plant-based."
    ],
    ingredients: ["250ml Almond Milk", "1 tsp Apple Cider Vinegar", "300g Flour", "200g Coconut Sugar"]
  },
  {
    id: 3,
    title: "OUR ORGANIC VANILLA JOURNEY",
    date: "Dec 01, 2026",
    image: menuItems[2].image, // Using Tart image
    desc: "We traveled to Madagascar to find the perfect bean. Here is the story.",
    content: [
      "Real vanilla is the second most expensive spice in the world, right after saffron. But once you taste the real thing, you realize that synthetic essence is just a poor imitation.",
      "Last summer, I flew to Madagascar to meet the farmers who pollinate these orchids by hand. Standing in the curing sheds, the air was heavy with a sweet, smoky, and floral aroma that you just don't get from a bottle.",
      "We brought back kilos of these Grade A beans. We scrape the seeds directly into our custards and frostings, ensuring that every bite of Sophia's Sweets carries the authentic, complex flavor of the world's finest vanilla."
    ],
    ingredients: ["Madagascan Vanilla Beans", "Patience", "Love", "Fair Trade Sourcing"]
  }
];