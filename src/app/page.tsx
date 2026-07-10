import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import AdsCarousel from "@/components/shared/AdsCarousel";
import CategoryNav from "@/components/shared/CategoryNav";
import ProductCard from "@/components/shared/ProductCard";
import { dummyProducts, dummyUsers } from "@/lib/dummy-data";

export default function Home() {
  // Sort products: Paid users first, then by date (simulated)
  const sortedProducts = [...dummyProducts].sort((a, b) => {
    const sellerA = dummyUsers.find((u) => u.id === a.sellerId);
    const sellerB = dummyUsers.find((u) => u.id === b.sellerId);
    
    if (sellerA?.tier === "paid" && sellerB?.tier !== "paid") return -1;
    if (sellerA?.tier !== "paid" && sellerB?.tier === "paid") return 1;
    
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <AdsCarousel />
        <CategoryNav />
        
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Rekomendasi Terbaru</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
