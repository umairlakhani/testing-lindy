import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  Star, 
  MapPin, 
  Users, 
  Bed, 
  Bath, 
  Wifi, 
  Car, 
  Coffee,
  Waves,
  Mountain,
  Heart,
  Share
} from "lucide-react";
import Header from "@/components/Header";

// Mock data - in real app this would come from database
const mockProperty = {
  id: "1",
  title: "Cozy Alpine Chalet in Zermatt",
  description: "Experience the magic of the Swiss Alps in this beautifully appointed chalet with stunning Matterhorn views. Perfect for families or groups seeking an authentic mountain experience with modern amenities.",
  location: "Zermatt, Valais, Switzerland",
  address: "Hinterdorfstrasse 76, 3920 Zermatt",
  price: 280,
  currency: "CHF",
  rating: 4.9,
  reviewCount: 127,
  images: [
    "/api/placeholder/800/600",
    "/api/placeholder/400/300",
    "/api/placeholder/400/300",
    "/api/placeholder/400/300",
    "/api/placeholder/400/300"
  ],
  type: "Chalet",
  category: "ENTIRE_PLACE",
  bedrooms: 3,
  bathrooms: 2,
  maxGuests: 8,
  area: 120,
  amenities: [
    "WiFi", "Kitchen", "Parking", "Fireplace", "Balcony", 
    "Mountain view", "Ski storage", "Heating", "Hot tub"
  ],
  host: {
    name: "Maria Schmidt",
    image: "/api/placeholder/100/100",
    joinedYear: 2019,
    reviewCount: 89,
    rating: 4.8,
    isVerified: true
  }
};

const amenityIcons: { [key: string]: any } = {
  "WiFi": Wifi,
  "Kitchen": Coffee,
  "Parking": Car,
  "Mountain view": Mountain,
  "Hot tub": Waves
};

export default function PropertyPage({ params }: { params: { id: string } }) {
  // In real app, fetch property data based on params.id
  const property = mockProperty;

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-current text-yellow-400" />
                <span className="font-medium">{property.rating}</span>
                <span className="text-gray-500">({property.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{property.location}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </div>

        {/* Images */}
        <div className="grid grid-cols-4 gap-2 mb-8 h-96">
          <div className="col-span-2 row-span-2">
            <Image
              src={property.images[0]}
              alt={property.title}
              width={800}
              height={600}
              className="w-full h-full object-cover rounded-l-xl"
            />
          </div>
          <div className="grid grid-cols-1 gap-2">
            <Image
              src={property.images[1]}
              alt={property.title}
              width={400}
              height={300}
              className="w-full h-full object-cover"
            />
            <Image
              src={property.images[2]}
              alt={property.title}
              width={400}
              height={300}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 gap-2">
            <Image
              src={property.images[3]}
              alt={property.title}
              width={400}
              height={300}
              className="w-full h-full object-cover"
            />
            <Image
              src={property.images[4]}
              alt={property.title}
              width={400}
              height={300}
              className="w-full h-full object-cover rounded-tr-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Info */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {property.category.replace('_', ' ')} hosted by {property.host.name}
                  </h2>
                  <div className="flex items-center space-x-4 text-gray-600 mt-1">
                    <span className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{property.maxGuests} guests</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Bed className="h-4 w-4" />
                      <span>{property.bedrooms} bedrooms</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Bath className="h-4 w-4" />
                      <span>{property.bathrooms} bathrooms</span>
                    </span>
                  </div>
                </div>
                <Image
                  src={property.host.image}
                  alt={property.host.name}
                  width={56}
                  height={56}
                  className="rounded-full"
                />
              </div>
              
              <Separator className="my-6" />
              
              <div>
                <h3 className="text-lg font-semibold mb-3">About this place</h3>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-lg font-semibold mb-4">What this place offers</h3>
              <div className="grid grid-cols-2 gap-4">
                {property.amenities.map((amenity) => {
                  const IconComponent = amenityIcons[amenity] || Coffee;
                  return (
                    <div key={amenity} className="flex items-center space-x-3">
                      <IconComponent className="h-5 w-5 text-gray-600" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Star className="h-5 w-5 fill-current text-yellow-400" />
                <span className="text-lg font-semibold">{property.rating}</span>
                <span className="text-gray-500">({property.reviewCount} reviews)</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Mock reviews */}
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <Image
                          src="/api/placeholder/40/40"
                          alt="Reviewer"
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium">Guest {i}</span>
                            <div className="flex">
                              {[1,2,3,4,5].map((star) => (
                                <Star key={star} className="h-3 w-3 fill-current text-yellow-400" />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">
                            Amazing stay! The chalet exceeded our expectations with stunning views and perfect amenities.
                          </p>
                          <span className="text-xs text-gray-500">2 weeks ago</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <div className="flex items-baseline space-x-2 mb-4">
                  <span className="text-2xl font-bold">{property.currency} {property.price}</span>
                  <span className="text-gray-600">night</span>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border rounded-lg p-3">
                      <label className="text-xs font-medium text-gray-700 uppercase">Check-in</label>
                      <div className="text-sm">Add date</div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <label className="text-xs font-medium text-gray-700 uppercase">Check-out</label>
                      <div className="text-sm">Add date</div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-3">
                    <label className="text-xs font-medium text-gray-700 uppercase">Guests</label>
                    <div className="text-sm">1 guest</div>
                  </div>
                  
                  <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-3">
                    Reserve
                  </Button>
                  
                  <p className="text-center text-sm text-gray-600">
                    You won't be charged yet
                  </p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>{property.currency} {property.price} x 5 nights</span>
                      <span>{property.currency} {property.price * 5}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cleaning fee</span>
                      <span>{property.currency} 50</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service fee</span>
                      <span>{property.currency} 75</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>{property.currency} {property.price * 5 + 50 + 75}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
