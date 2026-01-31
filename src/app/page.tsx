import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { restaurants } from "@/lib/data";
import RestaurantCard from "@/components/restaurant-card";
import AppHeader from "@/components/header";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1">
        <section className="relative w-full h-[50vh] min-h-[300px] flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-4 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-headline">
              Discover Your Next Favorite Meal
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
              From local Thai street food to international cuisine, delivered to your door.
            </p>
            <div className="flex max-w-lg mx-auto">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search restaurants or dishes..."
                  className="w-full pl-10 h-12 text-base text-foreground"
                />
              </div>
              <Button type="submit" size="lg" className="ml-2 bg-primary hover:bg-primary/90">
                Search
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tight mb-8 font-headline">Featured Restaurants</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button variant="outline" size="lg">Show More</Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted py-6">
        <div className="container text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ThaiExpress Lane. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
