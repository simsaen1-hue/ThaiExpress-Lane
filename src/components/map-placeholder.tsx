import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MapPin } from "lucide-react";

export default function MapPlaceholder() {
    const mapImage = PlaceHolderImages.find(img => img.id === 'map-placeholder');

    return (
        <div className="relative aspect-[16/9] w-full bg-muted">
            {mapImage && (
                <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={mapImage.imageHint}
                />
            )}
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center text-white p-4">
                <MapPin className="w-12 h-12 text-primary drop-shadow-lg mb-2" />
                <h3 className="text-xl font-bold">Live Map Disabled</h3>
                <p className="max-w-md">The live map requires a Google Maps API key. This is a placeholder for demonstration.</p>
            </div>
        </div>
    );
}
