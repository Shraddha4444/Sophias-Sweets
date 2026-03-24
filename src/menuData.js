import imgStrawberry from './assets/images/strawberry-cake.jpg'; 
import imgChocolate from './assets/images/chocolate-cake.jpg';
import imgLemon from './assets/images/lemon-tart.jpg';
import imgChocochips from './assets/images/chocochips.jpg';
import imgBlueberry from './assets/images/blueberry-cake.jpg';

export const menuItems = [
  {
    id: 1,
    title: "Velvet Strawberry",
    category: "Cakes",
    desc: "A three-layer sponge cake infused with fresh strawberry puree.",
    tag: "Best Seller",
    price: "$25",
    image: imgStrawberry
  },
  {
    id: 2,
    title: "Midnight Truffle",
    category: "Cakes",
    desc: "Dark chocolate ganache meets espresso-soaked sponge.",
    tag: "New Arrival",
    price: "$30",
    image: imgChocolate
  },
  {
    id: 3,
    title: "Lemon Cloud Tart",
    category: "Pastries",
    desc: "Zesty lemon curd topped with perfectly toasted swiss meringue.",
    tag: "Limited Time",
    price: "$18",
    image: imgLemon
  },
  {
    id: 4,
    title: "Choco-Chip Bliss",
    category: "Cookies",
    desc: "Chewy, gooey, and loaded with chunks of dark belgian chocolate.",
    tag: "Classic",
    price: "$12",
    image: imgChocochips
  },
  {
    id: 5,
    title: "Vegan Blueberry",
    category: "Vegan",
    desc: "100% plant-based goodness with wild blueberries and almond flour.",
    tag: "Healthy",
    price: "$22",
    image: imgBlueberry
  }
];