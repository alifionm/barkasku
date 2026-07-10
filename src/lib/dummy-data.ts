export type User = {
  id: string;
  name: string;
  avatar: string;
  whatsapp: string;
  location: string;
  campus?: string;
  tier: "free" | "paid";
};

export type Category = {
  id: string;
  name: string;
  iconName: string;
};

export type Product = {
  id: string;
  sellerId: string;
  categoryId: string;
  title: string;
  price: number;
  condition: "Baru" | "Bekas Seperti Baru" | "Bekas Baik" | "Bekas Layak Pakai";
  location: string;
  description: string;
  images: string[];
  status: "tersedia" | "terjual";
  createdAt: string;
};

export const dummyUsers: User[] = [
  {
    id: "u1",
    name: "Budi Santoso",
    avatar: "https://i.pravatar.cc/150?u=budi",
    whatsapp: "081234567890",
    location: "Sleman, DI Yogyakarta",
    campus: "Universitas Gadjah Mada",
    tier: "paid",
  },
  {
    id: "u2",
    name: "Siti Aminah",
    avatar: "https://i.pravatar.cc/150?u=siti",
    whatsapp: "081987654321",
    location: "Depok, Sleman",
    campus: "Universitas Negeri Yogyakarta",
    tier: "free",
  },
  {
    id: "u3",
    name: "Andi Wijaya",
    avatar: "https://i.pravatar.cc/150?u=andi",
    whatsapp: "082111222333",
    location: "Bantul, DI Yogyakarta",
    tier: "free",
  }
];

export const dummyCategories: Category[] = [
  { id: "c1", name: "Elektronik", iconName: "smartphone" },
  { id: "c2", name: "Kendaraan", iconName: "car" },
  { id: "c3", name: "Pakaian", iconName: "shirt" },
  { id: "c4", name: "Buku & Alat Tulis", iconName: "book" },
  { id: "c5", name: "Perabotan Kos", iconName: "sofa" },
  { id: "c6", name: "Olahraga", iconName: "bike" },
  { id: "c7", name: "Jasa & Lainnya", iconName: "briefcase" },
];

export const dummyProducts: Product[] = [
  {
    id: "p1",
    sellerId: "u1",
    categoryId: "c1",
    title: "MacBook Pro M1 2020 8/256GB - Mulus",
    price: 11500000,
    condition: "Bekas Seperti Baru",
    location: "Sleman, DI Yogyakarta",
    description: "Dijual cepat MacBook Pro M1 2020. Kondisi sangat mulus 99%, tidak ada lecet sama sekali. Baterai healt 95%. Kelengkapan fullset original. Nego tipis.",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531297172867-111195674c3d?auto=format&fit=crop&w=800&q=80"
    ],
    status: "tersedia",
    createdAt: "2023-10-25T10:00:00Z",
  },
  {
    id: "p2",
    sellerId: "u2",
    categoryId: "c5",
    title: "Meja Belajar Minimalis IKEA",
    price: 250000,
    condition: "Bekas Baik",
    location: "Depok, Sleman",
    description: "Meja belajar IKEA linnmon ukuran 100x60cm. Kondisi masih kokoh, ada sedikit goresan wajar pemakaian. Dijual karena mau pindah kos. Ambil sendiri di kos ya.",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80"
    ],
    status: "tersedia",
    createdAt: "2023-10-26T14:30:00Z",
  },
  {
    id: "p3",
    sellerId: "u1", // User bayar
    categoryId: "c2",
    title: "Honda Vario 125 Tahun 2018 Hitam",
    price: 14500000,
    condition: "Bekas Baik",
    location: "Sleman, DI Yogyakarta",
    description: "Surat lengkap, pajak hidup panjang. Mesin halus rutin servis bengkel resmi. Lecet pemakaian di bodi samping. Plat AB Kota.",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80"
    ],
    status: "tersedia",
    createdAt: "2023-10-24T09:15:00Z",
  },
  {
    id: "p4",
    sellerId: "u3",
    categoryId: "c4",
    title: "Buku Kalkulus Purcell Edisi 9",
    price: 80000,
    condition: "Bekas Layak Pakai",
    location: "Bantul, DI Yogyakarta",
    description: "Buku kalkulus legendaris. Ada coretan stabilo di beberapa halaman bab awal, sisanya bersih. Halaman lengkap tidak ada yang sobek.",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80"
    ],
    status: "tersedia",
    createdAt: "2023-10-27T08:00:00Z",
  },
  {
    id: "p5",
    sellerId: "u1", // User bayar
    categoryId: "c1",
    title: "Monitor LG 24MP59G 24 Inch 75Hz",
    price: 1200000,
    condition: "Bekas Seperti Baru",
    location: "Sleman, DI Yogyakarta",
    description: "Pemakaian 1 tahun, no dead pixel, mulus. Lengkap dus dan kabel HDMI. Jual karena upgrade ke 144Hz.",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
    ],
    status: "tersedia",
    createdAt: "2023-10-23T11:20:00Z",
  },
];
