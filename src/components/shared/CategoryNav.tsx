import Link from "next/link";
import { dummyCategories } from "@/lib/dummy-data";
import { Smartphone, Car, Shirt, Book, Sofa, Bike, Briefcase, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  smartphone: <Smartphone className="h-6 w-6" />,
  car: <Car className="h-6 w-6" />,
  shirt: <Shirt className="h-6 w-6" />,
  book: <Book className="h-6 w-6" />,
  sofa: <Sofa className="h-6 w-6" />,
  bike: <Bike className="h-6 w-6" />,
  briefcase: <Briefcase className="h-6 w-6" />,
};

export default function CategoryNav() {
  return (
    <div className="py-6 overflow-x-auto no-scrollbar border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-6 w-max mx-auto">
          <Link 
            href="/search"
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <LayoutGrid className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">Semua Kategori</span>
          </Link>

          {dummyCategories.map((category) => (
            <Link 
              key={category.id} 
              href={`/search?category=${category.id}`}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                {iconMap[category.iconName] || <LayoutGrid className="h-6 w-6" />}
              </div>
              <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition-colors">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
