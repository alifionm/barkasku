import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import CategoryNav from "@/components/shared/CategoryNav";
import ProductCard from "@/components/shared/ProductCard";
import { dummyProducts, dummyUsers, dummyCategories } from "@/lib/dummy-data";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  const categoryParam = typeof params.category === "string" ? params.category : undefined;
  
  // Filter products by category if provided
  let filteredProducts = [...dummyProducts];
  if (categoryParam) {
    filteredProducts = filteredProducts.filter((p) => p.categoryId === categoryParam);
  }

  // Sort products: Paid users first, then by date (simulated)
  const sortedProducts = filteredProducts.sort((a, b) => {
    const sellerA = dummyUsers.find((u) => u.id === a.sellerId);
    const sellerB = dummyUsers.find((u) => u.id === b.sellerId);
    
    if (sellerA?.tier === "paid" && sellerB?.tier !== "paid") return -1;
    if (sellerA?.tier !== "paid" && sellerB?.tier === "paid") return 1;
    
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const selectedCategory = dummyCategories.find((c) => c.id === categoryParam);
  const pageTitle = selectedCategory ? `Kategori: ${selectedCategory.name}` : "Semua Kategori";

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <CategoryNav />
        
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters (Simulated) */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-24 border rounded-xl p-4 bg-gray-50">
              <h3 className="font-semibold text-lg mb-4">Filter</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm text-gray-700 mb-2">Lokasi</h4>
                  <select className="w-full p-2 border rounded-md text-sm bg-white">
                    <option>Semua Lokasi</option>
                    <option>Sleman</option>
                    <option>Bantul</option>
                    <option>Kota Yogyakarta</option>
                  </select>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-gray-700 mb-2">Kondisi</h4>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" /> Baru
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" /> Bekas
                    </label>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-gray-700 mb-2">Rentang Harga</h4>
                  <div className="flex items-center gap-2">
                    <input type="number" placeholder="Min" className="w-full p-2 border rounded-md text-sm" />
                    <span>-</span>
                    <input type="number" placeholder="Max" className="w-full p-2 border rounded-md text-sm" />
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{pageTitle}</h1>
            <p className="text-gray-500 mb-6">Menampilkan {sortedProducts.length} barang</p>
            
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border rounded-xl bg-gray-50">
                <p className="text-gray-500">Belum ada barang di kategori ini.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
