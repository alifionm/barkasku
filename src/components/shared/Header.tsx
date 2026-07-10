import Link from "next/link";
import { Search, MessageCircle, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-primary text-primary-foreground shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="font-bold text-2xl tracking-tight text-white flex-shrink-0">
          Barkasku
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-xl hidden md:flex items-center relative">
          <Input 
            type="search" 
            placeholder="Cari barang bekas..." 
            className="w-full bg-white text-black pl-4 pr-10 rounded-full border-none focus-visible:ring-secondary"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white md:hidden">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white relative">
            <MessageCircle className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full border border-primary"></span>
          </Button>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" className="text-primary bg-white hover:bg-gray-100 font-medium">Masuk</Button>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-medium">Daftar</Button>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white md:hidden">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
