import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { dummyProducts, dummyUsers, dummyCategories } from "@/lib/dummy-data";
import { formatRupiah } from "@/lib/utils";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin, Share2, Heart, ShieldCheck, MessageCircle, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const product = dummyProducts.find((p) => p.id === id);
  
  if (!product) {
    notFound();
  }

  const seller = dummyUsers.find((u) => u.id === product.sellerId);
  const category = dummyCategories.find((c) => c.id === product.categoryId);
  const isPaidSeller = seller?.tier === "paid";

  return (
    <>
      <Header />
      <main className="flex-1 bg-gray-50/50 pb-12">
        {/* Breadcrumbs */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-3 flex items-center text-sm text-gray-500">
            <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <Link href={`/search?category=${category?.id}`} className="hover:text-primary transition-colors">
              {category?.name}
            </Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <span className="text-gray-900 truncate max-w-xs">{product.title}</span>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Content (Left/Top) */}
            <div className="w-full lg:w-[65%] xl:w-[70%]">
              <div className="bg-white rounded-2xl border overflow-hidden">
                {/* Main Image Gallery (Simplified) */}
                <div className="aspect-[4/3] md:aspect-video relative bg-gray-100">
                  <Image 
                    src={product.images[0]} 
                    alt={product.title} 
                    fill 
                    className="object-contain"
                  />
                  {/* Thumbnails if multiple images */}
                  {product.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {product.images.map((img, idx) => (
                        <div key={idx} className="w-16 h-16 rounded-md border-2 border-white overflow-hidden relative cursor-pointer opacity-80 hover:opacity-100 transition-opacity">
                          <Image src={img} alt="" fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-6 md:p-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Detail Barang</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-sm">
                    <div>
                      <p className="text-gray-500 mb-1">Kategori</p>
                      <p className="font-medium text-primary">{category?.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Kondisi</p>
                      <p className="font-medium text-gray-900">{product.condition}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Status</p>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {product.status === "tersedia" ? "Tersedia" : "Terjual"}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Dilihat</p>
                      <p className="font-medium text-gray-900">42 kali</p>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-4">Deskripsi</h2>
                  <div className="prose prose-sm md:prose-base max-w-none text-gray-700 whitespace-pre-wrap">
                    {product.description}
                  </div>
                  
                  <div className="mt-8 flex items-center gap-2 text-sm text-gray-500 border-t pt-6">
                    <Clock className="w-4 h-4" />
                    <span>Diiklankan sejak {new Date(product.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar (Right/Bottom) */}
            <div className="w-full lg:w-[35%] xl:w-[30%] space-y-6">
              
              {/* Pricing & Actions Card */}
              <div className="bg-white rounded-2xl border p-6 sticky top-24 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
                  {product.title}
                </h1>
                <p className="text-3xl font-bold text-primary mb-6">
                  {formatRupiah(product.price)}
                </p>
                
                <div className="flex items-center gap-2 text-gray-600 mb-6">
                  <MapPin className="w-5 h-5 flex-shrink-0" />
                  <span>{product.location}</span>
                </div>

                <div className="flex gap-3 mb-6">
                  <Button variant="outline" className="flex-1 border-gray-300 hover:bg-gray-50 text-gray-700 transition-colors">
                    <Heart className="w-4 h-4 mr-2" /> Simpan
                  </Button>
                  <Button variant="outline" className="flex-1 border-gray-300 hover:bg-gray-50 text-gray-700 transition-colors">
                    <Share2 className="w-4 h-4 mr-2" /> Bagikan
                  </Button>
                </div>

                <div className="space-y-3">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg shadow-sm">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat dengan Penjual
                  </Button>
                  <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50 h-12 shadow-sm transition-colors">
                    <Phone className="w-5 h-5 mr-2" />
                    Chat via WhatsApp
                  </Button>
                </div>
              </div>

              {/* Rekber Banner */}
              <div className="bg-yellow-50 rounded-2xl border border-yellow-200 p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Transaksi Lebih Aman</h3>
                    <p className="text-sm text-gray-700 mb-4">
                      Gunakan layanan Rekber Manual kami. Uang Anda aman sampai barang diterima.
                    </p>
                    <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 border border-yellow-400 font-semibold transition-colors">
                      Ajukan Rekber Manual
                    </Button>
                  </div>
                </div>
              </div>

              {/* Seller Profile */}
              <div className="bg-white rounded-2xl border p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Informasi Penjual</h3>
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14 border border-gray-200">
                    <AvatarImage src={seller?.avatar} alt={seller?.name} />
                    <AvatarFallback>{seller?.name?.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-gray-900">{seller?.name}</p>
                      {isPaidSeller && (
                        <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary text-[10px] px-1.5 py-0">User Bayar</Badge>
                      )}
                    </div>
                    {seller?.campus && (
                      <p className="text-xs text-gray-500 mt-1">{seller.campus}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-1">Aktif 2 jam lalu</p>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
