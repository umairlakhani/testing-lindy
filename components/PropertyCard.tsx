"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  images: string[];
  type: string;
  category: string;
}

export default function PropertyCard({
  id,
  title,
  location,
  price,
  currency,
  rating,
  reviewCount,
  images,
  type,
  category,
}: PropertyCardProps) {
  return (
    <div className="group cursor-pointer">
      <Link href={`/property/${id}`}>
        <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
          <Image
            src={images[0] || "/placeholder-property.jpg"}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-3 right-3 rounded-full bg-white/80 hover:bg-white p-2"
            onClick={(e) => {
              e.preventDefault();
              // Handle favorite toggle
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
          <Badge className="absolute top-3 left-3 bg-white text-black">
            {type}
          </Badge>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 truncate">{title}</h3>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-current text-yellow-400" />
              <span className="text-sm font-medium">{rating}</span>
              <span className="text-sm text-gray-500">({reviewCount})</span>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm">{location}</p>
          <p className="text-gray-600 text-sm capitalize">{category.replace('_', ' ')}</p>
          
          <div className="flex items-baseline space-x-1">
            <span className="font-semibold text-gray-900">
              {currency} {price}
            </span>
            <span className="text-gray-600 text-sm">night</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
