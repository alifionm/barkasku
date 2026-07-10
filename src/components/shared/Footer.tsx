import Link from "next/link";
import { MapPin, ShieldCheck, HelpCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="font-bold text-2xl tracking-tight text-primary mb-4 block">
              Barkasku
            </Link>
            <p className="text-sm text-gray-600 mb-4">
              Marketplace barang bekas terpercaya untuk mahasiswa dan masyarakat Yogyakarta. Mudah, aman, dan tanpa biaya tersembunyi.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <span className="sr-only">Instagram</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Jelajahi</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/search" className="hover:text-primary transition-colors">Semua Kategori</Link></li>
              <li><Link href="/search" className="hover:text-primary transition-colors">Elektronik & Gadget</Link></li>
              <li><Link href="/search" className="hover:text-primary transition-colors">Kendaraan</Link></li>
              <li><Link href="/search" className="hover:text-primary transition-colors">Perabotan Kos</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Informasi</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  Tips Aman Bertransaksi
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Area Layanan Kami
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  Pusat Bantuan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Kebijakan</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Panduan Rekber Manual</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Barkasku. Hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            Dibuat dengan <span className="text-red-500">❤️</span> di Yogyakarta
          </div>
        </div>
      </div>
    </footer>
  );
}
