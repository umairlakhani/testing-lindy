"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, User, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Swiss Rentals</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="flex items-center border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow">
                <Input
                  type="text"
                  placeholder="Where are you going?"
                  className="border-0 rounded-l-full pl-6 pr-4 py-3 focus:ring-0 focus:border-0"
                />
                <div className="border-l border-gray-300 px-4 py-3">
                  <span className="text-sm text-gray-600">Check in</span>
                </div>
                <div className="border-l border-gray-300 px-4 py-3">
                  <span className="text-sm text-gray-600">Check out</span>
                </div>
                <div className="border-l border-gray-300 px-4 py-3">
                  <span className="text-sm text-gray-600">Guests</span>
                </div>
                <Button size="sm" className="rounded-full mr-2 bg-red-500 hover:bg-red-600">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center space-x-4">
            <Link href="/host" className="hidden md:block text-sm font-medium text-gray-700 hover:text-gray-900">
              Become a host
            </Link>
            
            <Button variant="ghost" size="sm" className="hidden md:flex items-center space-x-1">
              <Globe className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center space-x-2 rounded-full border-gray-300">
                  <Menu className="h-4 w-4" />
                  <User className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <Link href="/login" className="w-full">Sign up</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/login" className="w-full">Log in</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/host" className="w-full">Host your home</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/help" className="w-full">Help</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="flex items-center border border-gray-300 rounded-full shadow-sm">
            <Search className="h-4 w-4 ml-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Where are you going?"
              className="border-0 rounded-full focus:ring-0 focus:border-0"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
