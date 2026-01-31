import { orders } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Package, CookingPot, Bike, CheckCircle } from "lucide-react";
import MapPlaceholder from "@/components/map-placeholder";
import AppHeader from "@/components/header";
import { cn } from "@/lib/utils";

const statusSteps = [
    { name: 'Order Placed', icon: Package },
    { name: 'Preparing', icon: CookingPot },
    { name: 'Out for Delivery', icon: Bike },
    { name: 'Delivered', icon: CheckCircle },
]

export default async function OrderTrackingPage({ params }: { params: { orderId: string } }) {
  const order = orders.find(o => o.id === params.orderId);

  if (!order) {
    notFound();
  }

  const currentStatusIndex = statusSteps.findIndex(s => s.name === order.status);
  const deliveryFee = 40;

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <div className="container mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold font-headline">Order Tracking</h1>
            <p className="text-muted-foreground">Order ID: #{order.id}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card className="overflow-hidden">
                    <CardHeader>
                        <CardTitle>Live Delivery Map</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <MapPlaceholder />
                    </CardContent>
                </Card>
            </div>
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Order Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4">
                            Estimated Delivery: <span className="font-semibold text-foreground">{order.estimatedDeliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </p>
                        <div className="relative">
                            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border" />
                            {statusSteps.map((step, index) => (
                                <div key={step.name} className="flex items-start gap-4 mb-6 last:mb-0">
                                    <div className={cn(
                                        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center z-10",
                                        index <= currentStatusIndex ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                                    )}>
                                        <step.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className={cn(
                                            "font-semibold",
                                            index <= currentStatusIndex ? 'text-foreground' : 'text-muted-foreground'
                                        )}>{step.name}</p>
                                        {index === currentStatusIndex && <p className="text-sm text-primary">Your order is here</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Order Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul>
                        {order.items.map(({ menuItem, quantity }) => (
                            <li key={menuItem.id} className="flex justify-between items-center py-2">
                                <span>{quantity} x {menuItem.name}</span>
                                <span className="font-medium">฿{menuItem.price * quantity}</span>
                            </li>
                        ))}
                        </ul>
                        <Separator className="my-4" />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>฿{order.items.reduce((acc, i) => acc + i.menuItem.price * i.quantity, 0) + deliveryFee}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </div>
  );
}
