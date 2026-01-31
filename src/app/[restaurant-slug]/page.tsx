import Image from "next/image";
import { restaurants } from "@/lib/data";
import { notFound } from "next/navigation";
import { Star, Clock, ChefHat } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MenuItemCard from "@/components/menu-item-card";
import AppHeader from "@/components/header";

type RestaurantPageProps = {
  params: {
    "restaurant-slug": string;
  };
};

export function generateStaticParams() {
  return restaurants.map((restaurant) => ({
    "restaurant-slug": restaurant.slug,
  }));
}

export default function RestaurantPage({ params }: RestaurantPageProps) {
  const restaurant = restaurants.find(
    (r) => r.slug === params["restaurant-slug"]
  );

  if (!restaurant) {
    notFound();
  }

  const { name, rating, deliveryTime, cuisine, heroImage, menu } = restaurant;

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main>
        <section className="relative w-full h-80 text-white">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="container relative h-full flex flex-col justify-end pb-8">
            <h1 className="text-5xl font-extrabold tracking-tight font-headline">{name}</h1>
            <div className="flex items-center space-x-4 mt-2 text-lg">
              <div className="flex items-center">
                <ChefHat className="w-5 h-5 mr-1.5" />
                <span>{cuisine}</span>
              </div>
              <div className="flex items-center">
                <Star className="w-5 h-5 mr-1.5 text-yellow-400 fill-yellow-400" />
                <span>{rating}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-1.5" />
                <span>{deliveryTime} min delivery</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            {menu && menu.length > 0 ? (
                <Tabs defaultValue={menu[0].name} className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
                    {menu.map((category) => (
                    <TabsTrigger key={category.name} value={category.name}>
                        {category.name}
                    </TabsTrigger>
                    ))}
                </TabsList>
                {menu.map((category) => (
                    <TabsContent key={category.name} value={category.name}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {category.items.map((item) => (
                        <MenuItemCard key={item.id} item={item} />
                        ))}
                    </div>
                    </TabsContent>
                ))}
                </Tabs>
            ) : (
                <div className="text-center py-16 text-muted-foreground">
                    <p>This restaurant has not added any menu items yet.</p>
                </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
