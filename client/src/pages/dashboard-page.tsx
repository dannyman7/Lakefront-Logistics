import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Package, MapPin, Search, ArrowRight, Truck, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isBooking, setIsBooking] = useState(false);

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const handleBookDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooking(true);
    
    setTimeout(() => {
      setIsBooking(false);
      toast({
        title: "Delivery Booked",
        description: "Your delivery has been scheduled successfully. Tracking ID: TRK-" + Math.floor(Math.random() * 10000)
      });
    }, 1500);
  };

  const mockDeliveries = [
    { id: "TRK-90210", status: "In Transit", destination: "New York, NY", date: "Today, 4:30 PM" },
    { id: "TRK-84392", status: "Delivered", destination: "San Francisco, CA", date: "Yesterday" },
    { id: "TRK-71284", status: "Processing", destination: "London, UK", date: "Tomorrow" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="px-6 py-4 flex items-center justify-between border-b border-white/5 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setLocation("/")}>
          <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold font-display">
            L
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:inline">Lakefront Global</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-sm text-muted-foreground">
            Welcome, <span className="text-foreground font-medium">{user?.name}</span>
          </div>
          {user?.role === "admin" && (
            <Button variant="outline" size="sm" className="border-white/10" onClick={() => setLocation("/admin")}>
              Admin Panel
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Actions */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-white/10 bg-black/20">
              <CardHeader>
                <CardTitle className="font-display">Book a Delivery</CardTitle>
                <CardDescription>Schedule a new shipment</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleBookDelivery} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="origin">Origin</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="origin" required placeholder="Pickup address" className="pl-9 bg-white/5 border-white/10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="destination">Destination</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="destination" required placeholder="Delivery address" className="pl-9 bg-white/5 border-white/10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="package-type">Package Type</Label>
                    <select id="package-type" className="flex h-10 w-full items-center justify-between rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option value="standard" className="bg-background text-foreground">Standard Box</option>
                      <option value="document" className="bg-background text-foreground">Document</option>
                      <option value="fragile" className="bg-background text-foreground">Fragile/Electronics</option>
                      <option value="heavy" className="bg-background text-foreground">Heavy Cargo</option>
                    </select>
                  </div>
                  <Button type="submit" className="w-full shadow-lg shadow-primary/20 mt-2" disabled={isBooking}>
                    {isBooking ? "Scheduling..." : "Get Quote & Book"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-primary/5">
              <CardHeader>
                <CardTitle className="font-display text-lg flex items-center gap-2">
                  <Search className="w-5 h-5 text-primary" />
                  Quick Track
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input placeholder="Enter Tracking ID..." className="bg-white/5 border-white/10" id="quick-track-input" />
                  <Button onClick={() => {
                    const input = document.getElementById('quick-track-input') as HTMLInputElement;
                    if(input.value) setLocation(`/tracking/${input.value}`);
                  }}>Track</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Dashboard Data */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="border-white/10 bg-white/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Active Deliveries</p>
                    <Truck className="h-4 w-4 text-primary" />
                  </div>
                  <div className="text-3xl font-bold font-display">2</div>
                </CardContent>
              </Card>
              <Card className="border-white/10 bg-white/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <Package className="h-4 w-4 text-primary" />
                  </div>
                  <div className="text-3xl font-bold font-display">14</div>
                </CardContent>
              </Card>
              <Card className="border-white/10 bg-white/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Next Arrival</p>
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <div className="text-xl font-bold font-display mt-2">Today, 4:30 PM</div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-white/10 bg-black/20">
              <CardHeader>
                <CardTitle className="font-display">Recent Shipments</CardTitle>
                <CardDescription>Track and manage your current packages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDeliveries.map((delivery) => (
                    <div key={delivery.id} className="flex items-center justify-between p-4 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-full ${
                          delivery.status === 'In Transit' ? 'bg-primary/20 text-primary' : 
                          delivery.status === 'Delivered' ? 'bg-green-500/20 text-green-500' : 
                          'bg-white/10 text-muted-foreground'
                        }`}>
                          <Package className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium">{delivery.id}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {delivery.destination}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{delivery.status}</p>
                        <p className="text-xs text-muted-foreground">{delivery.date}</p>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="mt-2 h-8 text-xs text-primary hover:text-primary hover:bg-primary/10"
                          onClick={() => setLocation(`/tracking/${delivery.id}`)}
                        >
                          View Live Map <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}