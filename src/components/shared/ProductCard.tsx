import Link from "next/link";
import Image from "next/image";
import { Product, dummyUsers } from "@/lib/dummy-data";
import { formatRupiah } from "@/lib/utils";
import { MapPin, Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const seller = dummyUsers.find(u => u.id === product.sellerId);
  const isPaid = seller?.tier === "paid";

  return (
    <Link href={`/product/${product.id}`} className="group relative block overflow-hidden rounded-xl border bg-white shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 relative">
        <Image 
          src={product.images[0]} 
          alt={product.title} 
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {isPaid && (
          <div className="absolute top-2 right-2 z-10">
            <Badge className="bg-secondary text-secondary-foreground font-semibold px-2 py-1 gap-1 border-none shadow-sm flex items-center">
              <Crown className="w-3 h-3" />
              Prioritas
            </Badge>
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-semibold text-gray-900 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
          {product.title}
        </h3>
        <p className="font-bold text-lg text-primary">
          {formatRupiah(product.price)}
        </p>
        
        <div className="mt-2 flex flex-col gap-1 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Badge variant="outline" className="font-normal bg-gray-50 text-gray-600 rounded-sm py-0">
              {product.condition}
            </Badge>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />
            <span className="truncate">{product.location}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
