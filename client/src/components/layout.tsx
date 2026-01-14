import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, X, Search, Phone, Mail, MapPin, Recycle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logoImage from "@assets/generated_images/atr_electronics_recycling_logo.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/store", label: "Shop Store" },
    { href: "/recycle", label: "Sell & Recycle" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-foreground text-primary-foreground py-2 text-xs md:text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone size={14} /> (800) 555-0199</span>
            <span className="hidden md:flex items-center gap-1"><Mail size={14} /> sales@atrecycle.com</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Free Shipping on Orders Over $100</span>
            <span className="hidden md:inline text-primary font-bold">Certified R2v3 Recycler</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
              <div className="h-10 w-10 relative overflow-hidden rounded-md bg-white border border-border p-1">
                 <img src={logoImage} alt="ATR Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none tracking-tight group-hover:text-primary transition-colors">ATR</span>
                <span className="text-[0.65rem] uppercase tracking-wider text-muted-foreground font-medium">Electronics Recycling</span>
              </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary font-bold" : "text-foreground"
                }`}>
                  {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full rounded-full border border-input bg-background px-9 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            
            <Button variant="ghost" size="icon" className="relative hover:bg-muted/50">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
              <span className="sr-only">Cart</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="text-lg font-medium py-2 border-b border-border" onClick={() => setIsMobileMenuOpen(false)}>
                        {link.label}
                    </Link>
                  ))}
                  <div className="mt-4">
                    <Button className="w-full justify-start gap-2" variant="outline">
                      <Recycle className="h-4 w-4" />
                      Request Pickup
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
             <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-white rounded-md p-0.5">
                   <img src={logoImage} alt="ATR Logo" className="w-full h-full object-contain" />
                </div>
                <span className="font-heading font-bold text-lg text-white">ATR Electronics</span>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed">
               Leading the way in sustainable electronics lifecycle management. We buy, sell, and recycle IT assets responsibly.
             </p>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-white mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/store?cat=laptops" className="hover:text-primary transition-colors">Laptops</Link></li>
              <li><Link href="/store?cat=desktops" className="hover:text-primary transition-colors">Desktops</Link></li>
              <li><Link href="/store?cat=monitors" className="hover:text-primary transition-colors">Monitors</Link></li>
              <li><Link href="/store?cat=parts" className="hover:text-primary transition-colors">Parts & Components</Link></li>
              <li><Link href="/store" className="hover:text-primary transition-colors">Clearance</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/recycle" className="hover:text-primary transition-colors">IT Asset Disposition</Link></li>
              <li><Link href="/recycle" className="hover:text-primary transition-colors">Data Destruction</Link></li>
              <li><Link href="/recycle" className="hover:text-primary transition-colors">Electronics Recycling</Link></li>
              <li><Link href="/recycle" className="hover:text-primary transition-colors">Corporate Buyback</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 shrink-0" />
                <span>123 Tech Blvd,<br/>Silicon Valley, CA 94000</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>(800) 555-0199</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>support@atrecycle.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} ATR Electronics Recycling. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
