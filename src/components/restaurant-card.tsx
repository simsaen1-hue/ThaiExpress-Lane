import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock } from "lucide-react";
import type { Restaurant } from "@/lib/data";

type RestaurantCardProps = {
  restaurant: Restaurant;
};

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/${restaurant.slug}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        <CardHeader className="p-0">
          <div className="relative aspect-[4/3]">
            <Image
              src={restaurant.image.imageUrl}
              alt={restaurant.image.description}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint={restaurant.image.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <Badge variant="secondary" className="mb-2">{restaurant.cuisine}</Badge>
            <CardTitle className="text-lg font-bold leading-tight mb-2">{restaurant.name}</CardTitle>
          </div>
          <div className="flex items-center text-sm text-muted-foreground mt-2">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
              <span>{restaurant.rating}</span>
            </div>
            <span className="mx-2">·</span>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span>{restaurant.deliveryTime} min</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
