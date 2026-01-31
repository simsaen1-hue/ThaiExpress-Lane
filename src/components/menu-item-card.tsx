'use client';

import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { MenuItem } from "@/lib/data";
import { useCart } from "@/context/cart-context";

type MenuItemCardProps = {
  item: MenuItem;
};

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addToCart } = useCart();

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3]">
          <Image
            src={item.image.imageUrl}
            alt={item.image.description}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={item.image.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <CardTitle className="text-lg font-semibold mb-1">{item.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-bold text-primary">
          ฿{item.price}
        </p>
        <Button size="sm" onClick={() => addToCart(item)}>
          <Plus className="mr-2 h-4 w-4" /> เพิ่ม
        </Button>
      </CardFooter>
    </Card>
  );
}
