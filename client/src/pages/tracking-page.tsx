import { useState, useEffect, useRef } from "react";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MapPin, Truck, Clock, Package, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { io, Socket } from "socket.io-client";

// This is a placeholder for the Google Map component.
// In a real application with an API key, we would use @react-google-maps/api
// For this mockup, we'll build a custom animated simulation using standard DOM elements
// that visually looks like a map UI with a moving marker.

export default function TrackingPage() {
  const [, params] = useRoute("/tracking/:id");
  const trackingId = params?.id || "TRK-UNKNOWN";
  const { user } = useAuth();
  
  const [eta, setEta] = useState(24); // minutes
  const [progress, setProgress] = useState(65); // percentage
  
  // Custom Map Simulation state
  const mapRef = useRef<HTMLDivElement>(null);
  const [markerPos, setMarkerPos] = useState({ x: 30, y: 70 }); // percentages
  
  useEffect(() => {
    // Simulate real-time tracking updates
    // In a real app, this would use Socket.io to connect to the backend
    /*
    const socket = io();
    socket.emit('subscribeToTracking', trackingId);
    socket.on('locationUpdate', (data) => {
      setMarkerPos({ x: data.lng, y: data.lat });
      setEta(data.eta);
    });
    return () => socket.disconnect();
    */

    // Mock animation for demonstration
    const interval = setInterval(() => {
      setMarkerPos(prev => {
        // Move towards center/top right (destination)
        const targetX = 75;
        const targetY = 25;
        
        const dx = targetX - prev.x;
        const dy = targetY - prev.y;
        
        // Stop moving if close
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
          setEta(0);
          setProgress(100);
          return prev;
        }
        
        // Update ETA and progress based on distance
        const dist = Math.sqrt(dx*dx + dy*dy);
        const newEta = Math.max(1, Math.floor(dist * 0.4));
        setEta(newEta);
        setProgress(Math.min(95, 100 - (dist * 0.8)));
        
        // Move 1% towards target each tick
        return {
          x: prev.x + dx * 0.05,
          y: prev.y + dy * 0.05
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [trackingId]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="px-6 py-4 flex items-center border-b border-white/5 bg-background/80 backdrop-blur-xl z-10">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="mr-4 text-muted-foreground">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display font-bold text-lg">Live Tracking</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{trackingId}</p>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row relative">
        {/* Map Simulation Area */}
        <div className="flex-1 relative bg-[#1a1c23] overflow-hidden" ref={mapRef}>
          {/* Simulated Map Grid/Features */}
          <div className="absolute inset-0 opacity-10" 
               style={{
                 backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                 backgroundSize: '40px 40px'
               }}
          />
          
          {/* Faked map roads */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,200 Q 150,250 300,100 T 600,150 T 900,50" stroke="white" strokeWidth="4" fill="none" />
            <path d="M 100,0 Q 150,150 100,300 T 200,600" stroke="white" strokeWidth="6" fill="none" />
            <path d="M 0,400 Q 400,350 500,500 T 800,450" stroke="#3b82f6" strokeWidth="8" fill="none" strokeOpacity="0.5" />
          </svg>

          {/* Origin Marker */}
          <div className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: '30%', top: '70%' }}>
            <div className="w-4 h-4 rounded-full bg-white/20 border-2 border-white mb-1" />
            <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-black/60 backdrop-blur whitespace-nowrap">Warehouse A</span>
          </div>

          {/* Destination Marker */}
          <div className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: '75%', top: '25%' }}>
            <div className="w-5 h-5 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mb-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-black/60 backdrop-blur whitespace-nowrap">Destination</span>
          </div>

          {/* Route Path (Simulated) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M 30% 70% Q 50% 60% 75% 25%" 
              stroke="url(#route-gradient)" 
              strokeWidth="4" 
              fill="none" 
              strokeDasharray="8 8"
              className="animate-[dash_2s_linear_infinite]"
            />
            <defs>
              <linearGradient id="route-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Moving Vehicle Marker */}
          <div 
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-linear z-10" 
            style={{ left: `${markerPos.x}%`, top: `${markerPos.y}%` }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping scale-150" />
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full shadow-xl flex items-center justify-center border-2 border-background">
                <Truck className="w-5 h-5" />
              </div>
              
              {/* Info tooltip attached to marker */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-background border border-white/10 rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
                <p className="text-xs font-bold text-primary">In Transit</p>
                <p className="text-[10px] text-muted-foreground">{Math.floor(markerPos.x * 2)} mph</p>
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-background" />
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-4 left-4 right-4 lg:hidden">
            <TrackingPanel eta={eta} progress={progress} trackingId={trackingId} />
          </div>
        </div>

        {/* Sidebar Panel (Desktop) */}
        <div className="hidden lg:block w-96 bg-background/95 backdrop-blur-xl border-l border-white/5 p-6 overflow-y-auto">
          <TrackingPanel eta={eta} progress={progress} trackingId={trackingId} />
        </div>
      </div>
      
      {/* Required for the dash animation in CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes dash {
          to {
            stroke-dashoffset: -16;
          }
        }
      `}} />
    </div>
  );
}

function TrackingPanel({ eta, progress, trackingId }: { eta: number, progress: number, trackingId: string }) {
  const isDelivered = progress >= 100;

  return (
    <Card className="border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl w-full">
      <CardHeader className="pb-4">
        <CardTitle className="font-display flex items-center justify-between">
          <span>Order Status</span>
          {isDelivered ? (
            <span className="text-sm font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded">Delivered</span>
          ) : (
            <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded animate-pulse">Live</span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* ETA & Progress */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Estimated Arrival</p>
                <p className="text-xl font-bold font-display">{isDelivered ? 'Arrived' : `${eta} mins`}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Origin</span>
              <span>Destination</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${isDelivered ? 'bg-green-500' : 'bg-primary'}`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Updates</h3>
          
          <div className="relative pl-6 pb-6 border-l border-white/10 last:pb-0 last:border-0">
            <div className={`absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full border-2 border-background ${isDelivered ? 'bg-green-500' : 'bg-white/20'}`} />
            <p className="text-sm font-medium">Package Delivered</p>
            <p className="text-xs text-muted-foreground">{isDelivered ? 'Just now' : 'Pending'}</p>
          </div>
          
          <div className="relative pl-6 pb-6 border-l border-white/10">
            <div className={`absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-primary border-2 border-background ${!isDelivered ? 'animate-ping' : ''}`} />
            <div className={`absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-primary border-2 border-background`} />
            <p className="text-sm font-medium">Out for Delivery</p>
            <p className="text-xs text-muted-foreground">Today, 8:45 AM • Courier: Michael</p>
          </div>
          
          <div className="relative pl-6 pb-6 border-l border-white/10">
            <div className="absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-white/40 border-2 border-background" />
            <p className="text-sm font-medium">Arrived at Local Facility</p>
            <p className="text-xs text-muted-foreground">Yesterday, 11:20 PM • Sort Facility NY</p>
          </div>
          
          <div className="relative pl-6">
            <div className="absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-white/40 border-2 border-background" />
            <p className="text-sm font-medium">Order Processed</p>
            <p className="text-xs text-muted-foreground">May 14, 2:30 PM</p>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}