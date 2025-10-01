"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Filter, SlidersHorizontal } from "lucide-react";

export default function SearchFilters() {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [guests, setGuests] = useState(1);
  const [bedrooms, setBedrooms] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);

  const propertyTypes = [
    "Apartment", "House", "Chalet", "Studio", "Villa", "Cabin", "Boat", "RV", "Treehouse", "Castle"
  ];

  const amenities = [
    "WiFi", "Kitchen", "Parking", "Pool", "Hot tub", "Fireplace", 
    "Balcony", "Garden", "Mountain view", "Lake view", "Pet friendly"
  ];

  return (
    <div className="flex items-center space-x-4 p-4 bg-white border-b">
      <div className="flex items-center space-x-2">
        <Label htmlFor="location">Location:</Label>
        <Input
          id="location"
          placeholder="City, Canton"
          className="w-48"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Label htmlFor="guests">Guests:</Label>
        <Select value={guests.toString()} onValueChange={(value) => setGuests(parseInt(value))}>
          <SelectTrigger className="w-24">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[1,2,3,4,5,6,7,8].map(num => (
              <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="flex items-center space-x-2">
            <SlidersHorizontal className="h-4 w-4" />
            <span>More filters</span>
          </Button>
        </SheetTrigger>
        <SheetContent className="w-96 overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>
              Refine your search to find the perfect stay
            </SheetDescription>
          </SheetHeader>
          
          <div className="space-y-6 mt-6">
            {/* Price Range */}
            <div>
              <Label className="text-base font-semibold">Price range (per night)</Label>
              <div className="mt-4">
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={2000}
                  step={50}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-sm text-gray-600">
                  <span>CHF {priceRange[0]}</span>
                  <span>CHF {priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Property Type */}
            <div>
              <Label className="text-base font-semibold">Property type</Label>
              <div className="grid grid-cols-2 gap-2 mt-3">
                {propertyTypes.map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox id={type} />
                    <Label htmlFor={type} className="text-sm">{type}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Rooms */}
            <div>
              <Label className="text-base font-semibold">Rooms</Label>
              <div className="space-y-3 mt-3">
                <div className="flex items-center justify-between">
                  <Label>Bedrooms</Label>
                  <Select value={bedrooms.toString()} onValueChange={(value) => setBedrooms(parseInt(value))}>
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[0,1,2,3,4,5].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num === 0 ? 'Any' : num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label>Bathrooms</Label>
                  <Select value={bathrooms.toString()} onValueChange={(value) => setBathrooms(parseInt(value))}>
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[0,1,2,3,4,5].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num === 0 ? 'Any' : num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <Label className="text-base font-semibold">Amenities</Label>
              <div className="grid grid-cols-1 gap-2 mt-3">
                {amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-2">
                    <Checkbox id={amenity} />
                    <Label htmlFor={amenity} className="text-sm">{amenity}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button variant="outline" className="flex-1">Clear all</Button>
              <Button className="flex-1 bg-red-500 hover:bg-red-600">Apply filters</Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
