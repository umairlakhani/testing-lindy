import Header from "@/components/Header";
import SearchFilters from "@/components/SearchFilters";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Users, Home } from "lucide-react";

// Mock data for demonstration
const mockProperties = [
  {
    id: "1",
    title: "Cozy Alpine Chalet in Zermatt",
    location: "Zermatt, Valais",
    price: 280,
    currency: "CHF",
    rating: 4.9,
    reviewCount: 127,
    images: ["/api/placeholder/400/400"],
    type: "Chalet",
    category: "ENTIRE_PLACE"
  },
  {
    id: "2", 
    title: "Modern Apartment with Lake View",
    location: "Lucerne, Central Switzerland",
    price: 180,
    currency: "CHF",
    rating: 4.7,
    reviewCount: 89,
    images: ["/api/placeholder/400/400"],
    type: "Apartment",
    category: "ENTIRE_PLACE"
  },
  {
    id: "3",
    title: "Historic Castle Suite",
    location: "Gruyères, Fribourg",
    price: 450,
    currency: "CHF",
    rating: 4.8,
    reviewCount: 56,
    images: ["/api/placeholder/400/400"],
    type: "Castle",
    category: "PRIVATE_ROOM"
  },
  {
    id: "4",
    title: "Lakeside Villa with Private Beach",
    location: "Montreux, Vaud",
    price: 380,
    currency: "CHF",
    rating: 4.9,
    reviewCount: 203,
    images: ["/api/placeholder/400/400"],
    type: "Villa",
    category: "ENTIRE_PLACE"
  },
  {
    id: "5",
    title: "Cozy Studio in Old Town",
    location: "Bern, Bern",
    price: 120,
    currency: "CHF",
    rating: 4.6,
    reviewCount: 78,
    images: ["/api/placeholder/400/400"],
    type: "Studio",
    category: "ENTIRE_PLACE"
  },
  {
    id: "6",
    title: "Mountain Cabin with Panoramic Views",
    location: "Interlaken, Bern",
    price: 220,
    currency: "CHF",
    rating: 4.8,
    reviewCount: 145,
    images: ["/api/placeholder/400/400"],
    type: "Cabin",
    category: "ENTIRE_PLACE"
  }
];

const categories = [
  { name: "Chalets", icon: Home, count: 1200 },
  { name: "Apartments", icon: Home, count: 2800 },
  { name: "Villas", icon: Home, count: 450 },
  { name: "Unique stays", icon: Star, count: 320 }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-blue-600 to-purple-700 flex items-center justify-center">
        <div className="text-center text-white space-y-4">
          <h1 className="text-5xl font-bold">Find your perfect stay in Switzerland</h1>
          <p className="text-xl opacity-90">Discover unique accommodations across the Swiss Alps and cities</p>
        </div>
      </section>

      {/* Search Filters */}
      <SearchFilters />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <div key={category.name} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border">
              <category.icon className="h-8 w-8 text-red-500 mb-3" />
              <h3 className="font-semibold text-gray-900">{category.name}</h3>
              <p className="text-sm text-gray-600">{category.count} properties</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured stays</h2>
          <Button variant="outline">View all</Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProperties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why choose Swiss Rentals?</h2>
            <p className="text-gray-600 mt-4">Your trusted partner for authentic Swiss experiences</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">5,000+ Properties</h3>
              <p className="text-gray-600">From Alpine chalets to city apartments across all 26 cantons</p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">4.8 Average Rating</h3>
              <p className="text-gray-600">Highly rated by thousands of satisfied guests</p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Multilingual customer support in German, French, Italian & English</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-xl font-bold">Swiss Rentals</span>
              </div>
              <p className="text-gray-400">Your gateway to authentic Swiss experiences</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Safety information</a></li>
                <li><a href="#" className="hover:text-white">Cancellation options</a></li>
                <li><a href="#" className="hover:text-white">Contact us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hosting</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Host your home</a></li>
                <li><a href="#" className="hover:text-white">Host resources</a></li>
                <li><a href="#" className="hover:text-white">Community forum</a></li>
                <li><a href="#" className="hover:text-white">Hosting responsibly</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Swiss Rentals</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
                <li><a href="#" className="hover:text-white">Investors</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Swiss Rentals. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
