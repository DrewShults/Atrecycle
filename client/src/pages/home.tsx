import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, RefreshCw, Cpu, Award, BadgeCheck } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { products, categories } from "@/lib/data";
import heroImage from "@assets/generated_images/modern_electronics_warehouse_e-commerce_hero.png";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full overflow-hidden flex items-center bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Electronics Warehouse" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-primary/20 border border-primary/50 text-primary text-sm font-semibold rounded-full mb-4 backdrop-blur-sm">
                Direct from the Source
              </span>
              <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
                Premium Tech. <br/>
                <span className="text-primary">Sustainable Prices.</span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-300 md:text-xl max-w-lg leading-relaxed"
            >
              Skip the marketplace fees. Buy certified refurbished electronics directly from ATR and save up to 70% off retail prices.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link href="/store">
                <Button size="lg" className="h-14 px-8 text-lg font-medium rounded-full shadow-lg shadow-primary/20">
                  Shop Inventory <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/recycle">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-medium rounded-full bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white">
                  Sell Your Tech
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-10 border-b bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">90-Day Warranty</h3>
                <p className="text-sm text-muted-foreground">On all devices</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <RefreshCw className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">30-Day Returns</h3>
                <p className="text-sm text-muted-foreground">Hassle-free</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">R2v3 Certified</h3>
                <p className="text-sm text-muted-foreground">Eco-friendly Process</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Fast Shipping</h3>
                <p className="text-sm text-muted-foreground">Tracked & Insured</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
               <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">Shop by Category</h2>
               <p className="text-muted-foreground mt-2">Find exactly what you need for home or office.</p>
            </div>
            <Link href="/store">
              <Button variant="link" className="text-primary hidden md:flex">View All Categories <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <Link key={idx} href={`/store`} className="group relative h-64 overflow-hidden rounded-2xl cursor-pointer block">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{cat.name}</h3>
                  </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold tracking-wider text-sm uppercase">Fresh Arrivals</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2 mb-4">New to Inventory</h2>
            <p className="text-muted-foreground">Our stock changes daily. Don't miss out on these premium refurbished deals.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 block">
                  <div className="relative h-64 overflow-hidden bg-white p-6 flex items-center justify-center">
                    <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{product.category}</span>
                      <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                          <BadgeCheck className="h-3 w-3" /> {product.condition}
                      </div>
                    </div>
                    <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">{product.title}</h3>
                    <div className="flex items-center gap-2 mb-6">
                      <span className="text-2xl font-bold text-foreground">${product.price}</span>
                      <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                    </div>
                    <Button className="w-full rounded-full font-semibold group-hover:bg-primary group-hover:text-white transition-colors">View Details</Button>
                  </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <Link href="/store">
                <Button size="lg" variant="outline" className="rounded-full px-8">View All Products</Button>
             </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary overflow-hidden relative">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-white">
               <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Bulk Buyer or Corporate IT?</h2>
               <p className="text-primary-foreground/80 text-lg mb-8">We offer special pricing for bulk orders and comprehensive IT Asset Disposition (ITAD) services for businesses.</p>
               <div className="flex gap-4">
                  <Button variant="secondary" size="lg" className="rounded-full font-bold">Contact Wholesale</Button>
                  <Button variant="outline" size="lg" className="rounded-full bg-transparent border-white text-white hover:bg-white hover:text-primary border-2">Learn About ITAD</Button>
               </div>
            </div>
            <div className="hidden md:block">
               <Cpu className="h-64 w-64 text-white/20" />
            </div>
         </div>
      </section>
    </div>
  );
}
