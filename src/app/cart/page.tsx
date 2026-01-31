'use client';

import Image from "next/image";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Trash2, CreditCard, Landmark, Apple, ShoppingBag } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import AppHeader from "@/components/header";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";


export default function CartPage() {
  const { cartItems, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const deliveryFee = 40;
  const total = totalPrice + deliveryFee;

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
        toast({
            variant: "destructive",
            title: "ตะกร้าของคุณว่างเปล่า",
            description: "โปรดเพิ่มสินค้าลงในตะกร้าก่อนทำการสั่งซื้อ",
        });
        return;
    }
    
    const orderId = "12345";
    clearCart();
    toast({
        title: "สั่งซื้อสำเร็จ!",
        description: `คำสั่งซื้อของคุณ #${orderId} ได้รับการยืนยันแล้ว`,
    });
    router.push(`/tracking/${orderId}`);
  }

  if (cartItems.length === 0) {
    return (
        <div className="flex flex-col min-h-screen">
            <AppHeader />
            <div className="container mx-auto max-w-6xl px-4 py-8 md:py-12 flex-1 flex flex-col items-center justify-center text-center">
                <ShoppingBag className="h-24 w-24 text-muted-foreground mb-4" />
                <h1 className="text-3xl font-bold mb-2">ตะกร้าของคุณว่างเปล่า</h1>
                <p className="text-muted-foreground mb-6">ดูเหมือนว่าคุณยังไม่ได้เพิ่มอะไรลงในตะกร้าเลย</p>
                <Button asChild>
                    <Link href="/">เริ่มเลือกซื้อสินค้า</Link>
                </Button>
            </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <div className="container mx-auto max-w-6xl px-4 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 font-headline">ตะกร้าของคุณ</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                <ul className="divide-y divide-border">
                  {cartItems.map(({ menuItem, quantity }) => (
                    <li key={menuItem.id} className="flex items-start gap-4 p-4 md:p-6">
                      <div className="relative h-20 w-20 md:h-24 md:w-24 rounded-md overflow-hidden flex-shrink-0">
                        <Image
                          src={menuItem.image.imageUrl}
                          alt={menuItem.image.description}
                          fill
                          className="object-cover"
                          data-ai-hint={menuItem.image.imageHint}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{menuItem.name}</h3>
                        <p className="text-sm text-muted-foreground">฿{menuItem.price}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(menuItem.id, quantity - 1)}>-</Button>
                            <span>{quantity}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(menuItem.id, quantity + 1)}>+</Button>
                          </div>
                          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(menuItem.id)}>
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                      <p className="font-semibold text-right">฿{menuItem.price * quantity}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>สรุปรายการสั่งซื้อ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ราคารวม</span>
                  <span>฿{totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ค่าจัดส่ง</span>
                  <span>฿{deliveryFee}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>ยอดรวมทั้งสิ้น</span>
                  <span>฿{total}</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>ชำระเงิน</CardTitle>
                <CardDescription>กรอกรายละเอียดของคุณเพื่อดำเนินการสั่งซื้อ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">ที่อยู่สำหรับจัดส่ง</Label>
                  <Input id="address" placeholder="123 ถนนสุขุมวิท, กรุงเทพฯ" />
                </div>
                <div className="space-y-2">
                  <Label>ช่องทางการชำระเงิน</Label>
                  <RadioGroup defaultValue="card" className="gap-4">
                    <Label className="flex items-center gap-3 rounded-md border p-3 has-[:checked]:border-primary">
                      <RadioGroupItem value="card" id="card" />
                      <CreditCard className="h-5 w-5" />
                      <span>บัตรเครดิต</span>
                    </Label>
                    <Label className="flex items-center gap-3 rounded-md border p-3 has-[:checked]:border-primary">
                      <RadioGroupItem value="bank" id="bank" />
                      <Landmark className="h-5 w-5" />
                      <span>โอนเงินผ่านธนาคาร</span>
                    </Label>
                     <Label className="flex items-center gap-3 rounded-md border p-3 has-[:checked]:border-primary">
                      <RadioGroupItem value="applepay" id="applepay" />
                      <Apple className="h-5 w-5" />
                      <span>Apple Pay</span>
                    </Label>
                  </RadioGroup>
                </div>
              </CardContent>
              <CardFooter>
                 <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handlePlaceOrder}>
                    สั่งซื้อ
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
