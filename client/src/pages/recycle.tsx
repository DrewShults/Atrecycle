import { motion } from "framer-motion";
import { Recycle, ArrowRight, CheckCircle2, Factory, HardDrive, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RecyclePage() {
  return (
    <div className="bg-background pb-20">
      {/* Hero */}
      <div className="bg-emerald-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-10"></div>
           <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-emerald-800 to-transparent opacity-50"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Sustainable Asset Recovery</h1>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              We help businesses and individuals recover value from their aging IT equipment while ensuring 100% data security and environmental compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50 rounded-full font-bold h-12 px-8">
                Get a Quote
              </Button>
              <Button size="lg" variant="outline" className="border-emerald-200 text-emerald-100 hover:bg-emerald-800 hover:text-white rounded-full font-bold h-12 px-8">
                View Certifications
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-muted-foreground">Comprehensive solutions for the entire lifecycle of your IT assets.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg transition-shadow">
            <div className="h-14 w-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
              <Factory className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold mb-3">IT Asset Disposition (ITAD)</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Secure, compliant retiring of corporate IT assets. We handle logistics, auditing, and remarketing to maximize your ROI.
            </p>
            <a href="#" className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">Learn more <ArrowRight className="h-4 w-4" /></a>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg transition-shadow">
            <div className="h-14 w-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-6">
              <HardDrive className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold mb-3">Secure Data Destruction</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              NIST 800-88 compliant data wiping and physical shredding. We provide Certificates of Destruction for every serialized drive.
            </p>
            <a href="#" className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">Learn more <ArrowRight className="h-4 w-4" /></a>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg transition-shadow">
            <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
              <Recycle className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold mb-3">R2v3 Recycling</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Zero-landfill policy. We responsibly recycle end-of-life electronics, harvesting raw materials to re-enter the supply chain.
            </p>
            <a href="#" className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">Learn more <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-muted/30 py-20">
         <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
               <h2 className="text-3xl font-heading font-bold mb-6">Why Trust ATR?</h2>
               <ul className="space-y-4">
                  {[
                    "R2v3 Certified Recycler",
                    "ISO 14001:2015 Environmental Management",
                    "ISO 45001:2018 Health & Safety",
                    "Downstream Vendor Auditing",
                    "Transparent Chain of Custody",
                    "Maximum Value Recovery"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                       <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                       <span className="font-medium text-foreground">{item}</span>
                    </li>
                  ))}
               </ul>
               <Button className="mt-8 rounded-full" size="lg">View Our Certifications</Button>
            </div>
            <div className="flex-1 bg-white p-8 rounded-2xl shadow-lg border border-border/50">
               <div className="flex items-start gap-4 mb-6">
                  <ShieldAlert className="h-10 w-10 text-primary mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Data Security is Paramount</h3>
                    <p className="text-muted-foreground text-sm">We understand that your data is your most valuable asset. Our facility is monitored 24/7 with strict access controls.</p>
                  </div>
               </div>
               <div className="aspect-video rounded-lg bg-slate-100 flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">[Facility Video Placeholder]</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
