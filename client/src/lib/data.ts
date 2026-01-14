export interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice: number;
  category: string;
  image: string;
  condition: "Excellent" | "Good" | "Fair";
  specs: string[];
}

export const products: Product[] = [
  {
    id: 1,
    title: "Dell Latitude 7490 | Core i7 | 16GB RAM",
    price: 349.99,
    originalPrice: 1299.99,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=3232&auto=format&fit=crop",
    condition: "Excellent",
    specs: ["Intel Core i7-8650U", "16GB DDR4 RAM", "512GB NVMe SSD", "14\" FHD Touchscreen"]
  },
  {
    id: 2,
    title: "HP EliteBook 840 G6 | Core i5 | 8GB RAM",
    price: 289.00,
    originalPrice: 1100.00,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=3087&auto=format&fit=crop",
    condition: "Good",
    specs: ["Intel Core i5-8365U", "8GB DDR4 RAM", "256GB SSD", "14\" FHD Display"]
  },
  {
    id: 3,
    title: "Lenovo ThinkCentre M720q Tiny Desktop",
    price: 199.99,
    originalPrice: 650.00,
    category: "Desktops",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=3242&auto=format&fit=crop",
    condition: "Excellent",
    specs: ["Intel Core i5-8400T", "16GB RAM", "256GB SSD", "Windows 11 Pro"]
  },
  {
    id: 4,
    title: "Dell UltraSharp U2415 24\" Monitor",
    price: 129.50,
    originalPrice: 350.00,
    category: "Monitors",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=3270&auto=format&fit=crop",
    condition: "Good",
    specs: ["1920x1200 Resolution", "IPS Panel", "HDMI/DisplayPort", "Adjustable Stand"]
  },
  {
    id: 5,
    title: "Apple MacBook Pro 13\" (2019) | Touch Bar",
    price: 599.00,
    originalPrice: 1799.00,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?q=80&w=3126&auto=format&fit=crop",
    condition: "Excellent",
    specs: ["Intel Core i5 Quad-Core", "8GB RAM", "256GB SSD", "Retina Display"]
  },
  {
    id: 6,
    title: "Samsung Galaxy S21 5G | 128GB Unlocked",
    price: 249.99,
    originalPrice: 799.99,
    category: "Phones",
    image: "https://images.unsplash.com/photo-1610945265078-38584e269f84?q=80&w=3270&auto=format&fit=crop",
    condition: "Good",
    specs: ["128GB Storage", "Phantom Gray", "Unlocked", "Grade A Refurbished"]
  }
];

export const categories = [
  { name: "Laptops", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=3271&auto=format&fit=crop" },
  { name: "Desktops", image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=3131&auto=format&fit=crop" },
  { name: "Monitors", image: "https://images.unsplash.com/photo-1547119957-634f1a1c0c25?q=80&w=3270&auto=format&fit=crop" },
  { name: "Phones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2600&auto=format&fit=crop" }
];
