import { useRoute, Link } from "wouter";
import { ArrowLeft, Check, Shield, Truck, Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import NotFound from "@/pages/not-found";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const id = params?.id ? parseInt(params.id) : null;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <NotFound />;
  }

  return (
    <div className="bg-background pb-20">
      <div className="container mx-auto px-4 py-8">
        <Link href="/store">
          <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Store
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="bg-white rounded-2xl p-8 border border-border flex items-center justify-center min-h-[400px]">
            <img 
              src={product.image} 
              alt={product.title} 
              className="w-full h-full object-contain max-h-[500px] mix-blend-multiply"
            />
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
                {product.category}
              </span>
              <span className="flex items-center gap-1 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                <Check className="h-3 w-3" /> {product.condition} Condition
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 leading-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-1 mb-6">
               {[1,2,3,4,5].map(i => (
                 <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
               ))}
               <span className="text-sm text-muted-foreground ml-2">(12 reviews)</span>
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-4xl font-bold text-foreground">${product.price}</span>
              <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
              <span className="text-sm font-bold text-destructive">
                Save ${(product.originalPrice - product.price).toFixed(2)}
              </span>
            </div>

            <div className="prose prose-slate mb-8">
              <p className="text-muted-foreground">
                Professionally refurbished by ATR technicians. This {product.category.toLowerCase().slice(0, -1)} has passed our rigorous 25-point inspection process and includes a 90-day warranty.
              </p>
              <ul className="mt-4 space-y-2">
                {product.specs.map((spec, i) => (
                  <li key={i} className="flex items-center text-sm font-medium text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="flex-1 rounded-full text-lg h-14">
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="flex-1 rounded-full text-lg h-14">
                Buy with PayPal
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-border">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm">90-Day Warranty</h4>
                  <p className="text-xs text-muted-foreground">Comprehensive coverage included.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm">Free Shipping</h4>
                  <p className="text-xs text-muted-foreground">On all orders over $100.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
