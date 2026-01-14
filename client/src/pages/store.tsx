import { useState } from "react";
import { Filter, ChevronDown, Check } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { products, categories } from "@/lib/data";

export default function Store() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredProducts = activeCategory 
    ? products.filter(p => p.category === activeCategory)
    : products;

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Header */}
      <div className="bg-muted/30 border-b py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-heading font-bold text-foreground">Shop Inventory</h1>
          <p className="text-muted-foreground mt-2">Quality tested. Certified refurbished. Sustainable choice.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block w-64 shrink-0 space-y-8">
          <div>
            <h3 className="font-bold mb-4 text-foreground">Categories</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setActiveCategory(null)}
                className={`flex items-center justify-between w-full text-sm py-2 px-3 rounded-md transition-colors ${!activeCategory ? "bg-primary text-white font-medium shadow-md" : "text-muted-foreground hover:bg-muted"}`}
              >
                All Products
                {!activeCategory && <Check className="h-4 w-4" />}
              </button>
              {categories.map((cat) => (
                <button 
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`flex items-center justify-between w-full text-sm py-2 px-3 rounded-md transition-colors ${activeCategory === cat.name ? "bg-primary text-white font-medium shadow-md" : "text-muted-foreground hover:bg-muted"}`}
                >
                  {cat.name}
                  {activeCategory === cat.name && <Check className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-foreground">Condition</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="cond-excellent" />
                <label htmlFor="cond-excellent" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Excellent</label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="cond-good" />
                <label htmlFor="cond-good" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Good</label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="cond-fair" />
                <label htmlFor="cond-fair" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Fair</label>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-foreground">Price Range</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="price-1" />
                <label htmlFor="price-1" className="text-sm font-medium leading-none">Under $100</label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="price-2" />
                <label htmlFor="price-2" className="text-sm font-medium leading-none">$100 - $300</label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="price-3" />
                <label htmlFor="price-3" className="text-sm font-medium leading-none">$300 - $500</label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="price-4" />
                <label htmlFor="price-4" className="text-sm font-medium leading-none">$500+</label>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Filter & Product Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground text-sm">Showing {filteredProducts.length} results</p>
            
            <div className="flex gap-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <Filter className="h-4 w-4 mr-2" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                   <SheetHeader>
                     <SheetTitle>Filters</SheetTitle>
                   </SheetHeader>
                   {/* Mobile Filter Content - Simplified Duplicate */}
                   <div className="mt-8 space-y-6">
                      <div>
                        <h4 className="font-bold mb-2">Categories</h4>
                        {categories.map((cat) => (
                          <div key={cat.name} className="py-2" onClick={() => setActiveCategory(cat.name)}>{cat.name}</div>
                        ))}
                      </div>
                   </div>
                </SheetContent>
              </Sheet>
              
              <Button variant="outline" size="sm" className="gap-2">
                Sort by: Featured <ChevronDown className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer">
                  <div className="relative h-56 p-6 bg-white flex items-center justify-center">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.originalPrice > product.price && (
                      <div className="absolute top-3 left-3 bg-destructive/10 text-destructive text-xs font-bold px-2 py-1 rounded">
                        Save ${(product.originalPrice - product.price).toFixed(0)}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="text-xs text-muted-foreground mb-1">{product.category}</div>
                    <h3 className="font-bold text-base leading-snug mb-2 group-hover:text-primary transition-colors">{product.title}</h3>
                    
                    <div className="mt-auto pt-4 flex items-end justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground line-through">${product.originalPrice}</div>
                        <div className="text-xl font-bold text-foreground">${product.price}</div>
                      </div>
                      <Button size="sm" className="rounded-full px-4">View</Button>
                    </div>
                  </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
