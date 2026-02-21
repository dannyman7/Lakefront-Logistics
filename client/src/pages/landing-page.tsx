import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Package, Truck, Globe, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b border-white/5 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold font-display">
            L
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Lakefront Global</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#tracking" className="hover:text-foreground transition-colors">Live Tracking</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/auth">
            <Button variant="ghost" className="hidden sm:inline-flex text-muted-foreground hover:text-foreground">Log in</Button>
          </Link>
          <Link href="/auth">
            <Button className="font-semibold shadow-lg shadow-primary/20">Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
          
          <div className="container px-4 md:px-6 mx-auto text-center max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium mb-8 text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Next-generation logistics platform
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60">
              Moving the world,<br />one package at a time.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience unparalleled visibility and control over your supply chain with Lakefront Global's real-time tracking and intelligent routing network.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base font-semibold shadow-xl shadow-primary/20">
                  Book a Delivery
                </Button>
              </Link>
              <Link href="/auth">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base font-semibold border-white/10 hover:bg-white/5">
                  Track Package
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 border-t border-white/5 bg-black/20">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Globe, title: "Global Reach", desc: "Delivering to over 150 countries worldwide with local expertise." },
                { icon: Truck, title: "Smart Routing", desc: "AI-powered logistics ensuring the fastest possible delivery paths." },
                { icon: Package, title: "Real-time Tracking", desc: "Live GPS updates and predictive ETAs down to the minute." },
                { icon: ShieldCheck, title: "Secure Transit", desc: "End-to-end encryption and physical security for your peace of mind." },
              ].map((feature, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 font-display">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-white/5">
        <p>© 2026 Lakefront Global. All rights reserved.</p>
      </footer>
    </div>
  );
}