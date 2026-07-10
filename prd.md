# PRD — Project Requirements Document

## 1. Overview
Barkasku adalah platform marketplace barang bekas berbasis web yang berfokus pada mahasiswa dan masyarakat Yogyakarta. Masalah utama yang ingin diselesaikan adalah jual beli barang bekas yang selama ini tersebar di media sosial dan grup WhatsApp, sehingga tidak terorganisir, sulit dicari, dan rawan penipuan.

Tujuan utama aplikasi adalah menyediakan platform sederhana bagi pengguna (mahasiswa, anak kos, fresh graduate, warga Jogja) untuk memposting dan mencari barang bekas berdasarkan kategori dan lokasi, bernegosiasi langsung melalui **chat realtime dalam aplikasi**, serta mengajukan bantuan transaksi aman (rekber manual) melalui admin. Platform juga membedakan dua tingkatan user — **User Gratis** dan **User Bayar** — di mana produk milik User Bayar otomatis tampil lebih atas di marketplace. Karena belum ada payment gateway, proses upgrade ke User Bayar dilakukan secara manual namun tetap efisien melalui satu alur pengajuan terpusat yang dikelola admin. Pada versi MVP, sistem ini juga menyediakan **CMS tersembunyi** yang hanya dapat diakses oleh admin untuk mengelola user, produk, laporan, chat, dan seluruh pengajuan manual (rekber maupun upgrade tier).

## 2. Requirements
Persyaratan tingkat tinggi untuk pengembangan sistem:
- **Aksesibilitas:** Aplikasi berbasis web, mobile-first, dapat diakses melalui browser desktop maupun mobile.
- **Pengguna:** Dua peran utama — User (penjual/pembeli, dengan dua tingkatan: Gratis dan Bayar) dan Admin (pengelola platform via CMS tersembunyi).
- **Autentikasi:** Registrasi sederhana tanpa verifikasi KTP/KTM, cukup nama, email, password, nomor WhatsApp, dan lokasi.
- **Kontak Transaksi:** Menggunakan **chat realtime dalam aplikasi** sebagai kanal utama negosiasi antara pembeli dan penjual. Tombol WhatsApp tetap tersedia sebagai kanal alternatif yang lebih cepat bagi yang terbiasa memakainya.
- **Sistem Tier User:** User Gratis dapat memposting barang seperti biasa. User Bayar mendapat keuntungan produknya otomatis diprioritaskan di posisi teratas marketplace selama masa aktif berlangsung.
- **Upgrade Tier Tanpa Payment Gateway:** Karena belum ada payment gateway, upgrade ke User Bayar dilakukan manual — user mengajukan lewat sistem, transfer manual, admin memverifikasi dan mengaktifkan tier lewat CMS. Proses ini dirancang memakai infrastruktur pengajuan yang sama dengan rekber agar efisien (satu sistem "pengajuan manual" untuk dua kebutuhan).
- **Keamanan Transaksi:** Tidak menggunakan payment gateway. Bantuan transaksi aman dilakukan secara manual oleh admin melalui WhatsApp, dengan status pengajuan tercatat di sistem.
- **CMS Tersembunyi:** Halaman admin tidak boleh ditautkan dari navigasi publik manapun. Akses hanya melalui URL khusus yang tidak diekspos, dan dilindungi oleh autentikasi role admin.

## 3. Core Features
Fitur-fitur kunci yang harus ada dalam versi pertama (MVP):

1. **Autentikasi & Profil**
   - Register, login, logout.
   - Edit profil (nama, WhatsApp, lokasi, kampus opsional).
   - Badge tier ditampilkan di profil (Gratis / Bayar).
2. **Manajemen Barang (User)**
   - Tambah, edit, hapus barang.
   - Kolom wajib: Nama barang, foto, harga, kategori, kondisi, lokasi, deskripsi.
   - Tandai barang sebagai tersedia/terjual.
3. **Marketplace & Sistem Prioritas**
   - Halaman daftar barang, diurutkan otomatis: produk dari **User Bayar aktif** tampil paling atas, sisanya diurutkan dari yang terbaru.
   - Prioritas ini otomatis mengikuti status tier penjual — admin tidak perlu menandai produk satu per satu.
   - Pencarian barang berdasarkan nama/kata kunci.
   - Filter berdasarkan kategori, lokasi, rentang harga, dan kondisi.
   - Halaman detail barang lengkap dengan galeri foto, info penjual (termasuk badge tier), tombol favorit, dan share.
4. **Chat Realtime Dalam Aplikasi**
   - Pembeli dapat membuka percakapan langsung dari halaman detail barang.
   - Pesan terkirim dan diterima secara realtime menggunakan realtime channel Insforge.
   - Riwayat chat tersimpan per produk agar mudah ditelusuri ulang oleh user.
   - Tombol "Hubungi via WhatsApp" tetap ada sebagai kanal cepat alternatif, dengan pesan otomatis berisi nama barang.
5. **Upgrade ke User Bayar (Manual, Tanpa Payment Gateway)**
   - Tombol "Upgrade ke User Bayar" di halaman profil/dashboard user.
   - Sistem membuat satu pengajuan manual dan mengarahkan user ke WhatsApp admin dengan pesan otomatis.
   - User transfer manual ke rekening admin, admin verifikasi, lalu mengaktifkan tier user beserta masa berlaku (misal 30 hari) langsung dari CMS.
   - Setelah masa berlaku habis, sistem otomatis menganggap user kembali ke tier Gratis saat query marketplace (tanpa perlu job terjadwal terpisah di MVP).
6. **Rekber Manual**
   - Tombol "Ajukan Rekber Manual" pada halaman detail barang.
   - Menggunakan alur pengajuan manual yang sama dengan upgrade tier (satu sistem, dua jenis pengajuan) agar lebih efisien dibangun dan dikelola.
   - Sistem mencatat pengajuan (produk, pembeli, penjual, status) dan mengarahkan pembeli ke WhatsApp admin.
7. **Laporan Barang**
   - Tombol laporkan barang mencurigakan/palsu pada halaman detail.
8. **Dashboard User**
   - Profil saya (termasuk status tier & masa berlaku), barang saya, barang terjual, favorit saya, chat saya.
9. **CMS Tersembunyi (Admin)**
   - Diakses melalui URL rahasia (tidak muncul di navigasi publik), dilindungi login khusus role admin.
   - Kelola user: lihat, nonaktifkan, **ubah tier user (Gratis/Bayar) beserta masa berlaku**.
   - Kelola barang (lihat, hapus barang bermasalah).
   - Kelola laporan (tinjau, ambil tindakan).
   - Kelola pengajuan manual (rekber & upgrade tier) dalam satu panel, dengan filter berdasarkan jenis pengajuan.
   - Pantau daftar chat antar user (untuk keperluan moderasi bila ada laporan).

## 4. User Flow

### 4.1 Alur Penjual
1. Buka website, register/login.
2. Lengkapi profil (WhatsApp, lokasi).
3. Klik "Jual Barang", isi data barang, simpan.
4. Barang tampil di marketplace — posisi otomatis lebih atas jika penjual berstatus User Bayar aktif.
5. Pembeli menghubungi melalui chat dalam aplikasi atau WhatsApp.
6. Setelah laku, tandai barang sebagai terjual.

### 4.2 Alur Pembeli
1. Buka website, lihat/cari barang.
2. Gunakan filter kategori, lokasi, atau harga.
3. Buka detail barang, baca deskripsi dan info penjual.
4. Klik "Chat" untuk bernegosiasi realtime dalam aplikasi, atau klik "Hubungi via WhatsApp" sebagai alternatif cepat.
5. Jika nilai transaksi besar atau ingin lebih aman, klik "Ajukan Rekber Manual".

### 4.3 Alur Chat Realtime
1. Pembeli membuka halaman detail barang, klik "Chat dengan Penjual".
2. Sistem membuat/menemukan percakapan yang terkait dengan produk tersebut.
3. Pesan terkirim melalui realtime channel Insforge, muncul instan di sisi penjual.
4. Kedua pihak dapat melanjutkan riwayat chat kapan saja dari menu "Chat Saya".

### 4.4 Alur Upgrade ke User Bayar (Manual, Efisien)
1. User membuka dashboard, klik "Upgrade ke User Bayar".
2. Sistem membuat pengajuan manual (tipe: upgrade_tier) dan mengarahkan user ke WhatsApp admin dengan pesan otomatis berisi jenis paket yang diinginkan.
3. User transfer manual ke rekening admin.
4. Admin memverifikasi dana masuk, lalu di CMS mengubah tier user menjadi "Bayar" dan menentukan tanggal masa berlaku.
5. Produk milik user tersebut otomatis naik ke posisi atas marketplace selama masa berlaku aktif — tanpa perlu diatur ulang per produk.
6. Saat masa berlaku habis, sistem otomatis memperlakukan user sebagai tier Gratis lagi pada query berikutnya.

### 4.5 Alur Rekber Manual (tanpa payment gateway)
1. Pembeli klik "Ajukan Rekber Manual" di halaman detail barang.
2. Sistem membuat pengajuan manual (tipe: rekber) dan mengarahkan pembeli ke WhatsApp admin dengan pesan otomatis berisi info barang.
3. Admin menghubungi pembeli dan penjual, memberi instruksi transfer ke rekening admin.
4. Pembeli transfer dana, admin mengonfirmasi dana masuk.
5. Penjual mengirim barang/COD sesuai kesepakatan.
6. Setelah pembeli konfirmasi barang diterima, admin meneruskan dana ke penjual dan menandai pengajuan selesai di CMS.

### 4.6 Alur Admin (CMS Tersembunyi)
1. Admin membuka URL khusus CMS (tidak terhubung dari halaman publik manapun).
2. Login menggunakan akun dengan role admin.
3. Memantau daftar user, barang, laporan, dan pengajuan manual (rekber & upgrade tier) dari dashboard CMS.
4. Menghapus barang bermasalah atau menonaktifkan user jika melanggar aturan.
5. Menindaklanjuti pengajuan rekber maupun upgrade tier secara manual via WhatsApp, lalu memperbarui statusnya di CMS — termasuk mengaktifkan tier Bayar dengan tanggal masa berlaku.

## 5. Architecture
Gambaran alur data untuk dua proses inti: chat realtime dan pengajuan manual (rekber/upgrade tier), dari sisi frontend hingga backend Insforge:

```mermaid
sequenceDiagram
    participant Buyer as Pembeli (Browser)
    participant Seller as Penjual (Browser)
    participant UI as Frontend (Next.js)
    participant RT as Insforge Realtime Channel
    participant API as Backend (Insforge)
    participant DB as Database (Insforge)

    Note over Buyer, DB: Proses Chat Realtime

    Buyer->>UI: Klik "Chat dengan Penjual"
    UI->>API: Buat/ambil conversation (product_id, buyer_id, seller_id)
    API->>DB: Simpan/ambil data conversation
    Buyer->>UI: Kirim pesan
    UI->>API: Simpan message baru
    API->>DB: Insert ke tabel messages
    API->>RT: Publish pesan ke channel conversation
    RT-->>Seller: Terima pesan realtime
    Seller->>UI: Lihat & balas pesan
```

```mermaid
sequenceDiagram
    participant User as User (Browser)
    participant UI as Frontend (Next.js)
    participant API as Backend (Insforge)
    participant DB as Database (Insforge)
    participant Admin as Admin (CMS Tersembunyi)

    Note over User, DB: Proses Pengajuan Manual (Rekber / Upgrade Tier)

    User->>UI: Klik "Ajukan Rekber" atau "Upgrade ke User Bayar"
    UI->>API: Kirim Request (Create admin_request, type: rekber/upgrade_tier)
    API->>DB: Validasi & Simpan Data Pengajuan
    DB-->>API: Konfirmasi Sukses
    API-->>UI: Kirim Status Sukses
    UI-->>User: Redirect ke WhatsApp Admin (pesan otomatis)
    Admin->>UI: Login CMS tersembunyi
    UI->>API: Ambil Daftar Pengajuan (filter by type)
    API->>DB: Query admin_requests
    DB-->>API: Data Pengajuan
    API-->>UI: Tampilkan di Dashboard CMS
    Admin->>UI: Update Status Pengajuan / Aktifkan Tier User
    UI->>API: Kirim Update Status (dan update users.tier bila upgrade_tier)
    API->>DB: Simpan Perubahan
```

## 6. Database Schema

Entity Relationship Diagram (ERD) struktur database utama:

```mermaid
erDiagram
    users {
        int id PK
        string name
        string email
        string password_hash
        string whatsapp
        string location
        string campus
        string role
        string tier
        datetime tier_expires_at
        datetime created_at
        datetime updated_at
    }

    categories {
        int id PK
        string name
        string icon
        datetime created_at
    }

    products {
        int id PK
        int user_id FK
        int category_id FK
        string title
        int price
        string condition
        string location
        string description
        string status
        datetime created_at
        datetime updated_at
    }

    product_images {
        int id PK
        int product_id FK
        string image_path
        boolean is_primary
        datetime created_at
    }

    reports {
        int id PK
        int product_id FK
        int user_id FK
        string reason
        string status
        datetime created_at
    }

    favorites {
        int id PK
        int user_id FK
        int product_id FK
        datetime created_at
    }

    conversations {
        int id PK
        int product_id FK
        int buyer_id FK
        int seller_id FK
        datetime created_at
        datetime updated_at
    }

    messages {
        int id PK
        int conversation_id FK
        int sender_id FK
        string content
        boolean is_read
        datetime created_at
    }

    admin_requests {
        int id PK
        string type
        int user_id FK
        int product_id FK
        int admin_id FK
        string status
        string notes
        datetime created_at
        datetime updated_at
    }

    users ||--o{ products : "posts"
    users ||--o{ reports : "files"
    users ||--o{ favorites : "saves"
    users ||--o{ admin_requests : "submits"
    users ||--o{ conversations : "buys/sells"
    users ||--o{ messages : "sends"
    categories ||--o{ products : "groups"
    products ||--o{ product_images : "has"
    products ||--o{ reports : "receives"
    products ||--o{ favorites : "receives"
    products ||--o{ conversations : "discussed in"
    products ||--o{ admin_requests : "involves"
    conversations ||--o{ messages : "contains"
```

| Tabel | Deskripsi |
|-------|-----------|
| **users** | Data pengguna (user & admin). Kolom `role` membedakan akses CMS, kolom `tier` (`free`/`paid`) dan `tier_expires_at` mengatur status prioritas marketplace |
| **categories** | Master kategori barang (elektronik, furnitur, fashion, dll) |
| **products** | Data barang yang diposting. Urutan tampil di marketplace dihitung dari tier & masa berlaku penjual (lihat catatan di bawah), bukan flag manual per produk |
| **product_images** | Galeri foto per produk |
| **reports** | Laporan barang mencurigakan dari user |
| **favorites** | Barang yang disimpan/disukai user |
| **conversations** | Sesi chat antara pembeli dan penjual, terhubung ke satu produk |
| **messages** | Pesan-pesan dalam satu conversation, dikirim/diterima realtime |
| **admin_requests** | Tabel gabungan untuk semua pengajuan manual yang butuh tindakan admin — `type` membedakan `rekber` dan `upgrade_tier`, sehingga tidak perlu tabel terpisah untuk tiap jenis pengajuan |

**Catatan efisiensi desain:**
- Prioritas produk User Bayar dihitung otomatis lewat query (`ORDER BY users.tier = 'paid' AND users.tier_expires_at > now() DESC, products.created_at DESC`), bukan lewat flag `is_promoted` yang harus diatur manual per produk. Admin cukup mengaktifkan tier user sekali, seluruh produknya otomatis naik.
- `admin_requests` sengaja digabung menjadi satu tabel dengan kolom `type` untuk rekber maupun upgrade tier, karena keduanya sama-sama proses "ajukan → WhatsApp admin → verifikasi manual → update status". Ini mengurangi duplikasi tabel, UI CMS, dan endpoint API.

## 7. Design & Technical Constraints

1. **Tech Stack**
   - **Frontend:** Next.js + TailwindCSS.
   - **UI Components:** shadcn/ui.
   - **Backend, Auth & Realtime:** Insforge — digunakan untuk autentikasi (login/register user & admin), penyimpanan data, dan realtime channel untuk fitur chat dalam aplikasi.
   - Role `admin` pada tabel `users` menjadi dasar pembatasan akses ke CMS tersembunyi (route guard di sisi Next.js middleware + validasi role di Insforge).

2. **CMS Tersembunyi**
   - Route CMS tidak boleh muncul di sitemap, navigasi publik, maupun tautan footer.
   - Disarankan menggunakan path acak/tidak umum, dilindungi middleware yang memverifikasi sesi dan role admin sebelum render halaman.
   - Jika akses ditolak, redirect ke halaman publik biasa (tidak menampilkan pesan yang mengonfirmasi keberadaan halaman admin).

3. **Typography Rules**
   Sistem antarmuka (UI) menggunakan font berikut:
   - **Sans:** `Inter, ui-sans-serif, system-ui`
   - **Serif:** `serif`
   - **Mono:** `ui-monospace, monospace`

4. **Batasan MVP**
   - Belum ada payment gateway — semua transaksi rekber dan upgrade tier dilakukan manual via WhatsApp admin, diaktifkan lewat CMS.
   - Belum ada verifikasi KTP/KTM, rating/review, atau notifikasi otomatis (di luar chat realtime).
   - Belum ada job terjadwal untuk auto-downgrade tier; status tier dihitung on-the-fly saat query berdasarkan `tier_expires_at`.

5. **Color Palette**

   | Warna | Hex | Peran |
   |-------|-----|-------|
   | 🟦 Teal | `#07708F` | Warna primer — header, tombol utama (CTA), tautan aktif, badge tier, elemen brand |
   | 🟨 Kuning | `#FFE300` | Warna aksen/sekunder — highlight promo/iklan, badge "User Bayar", elemen yang butuh perhatian |
   | ⬜ Putih | `#FFFFFF` | Warna dasar (background), kartu produk, area konten |
   | ⬛ Hitam | `#050505` | Warna teks utama, ikon, dan elemen kontras tinggi |

   **Panduan penggunaan:**
   - Teal (`#07708F`) dipakai dominan pada header, tombol primer (contoh: "Jual Barang", "Chat", "Upgrade ke User Bayar"), serta state aktif pada navigasi kategori.
   - Kuning (`#FFE300`) dipakai secukupnya sebagai aksen — misalnya badge produk User Bayar/prioritas, banner iklan internal, atau indikator promo, agar tidak mendominasi tampilan.
   - Putih (`#FFFFFF`) sebagai warna latar utama seluruh halaman dan kartu produk, menjaga tampilan bersih dan mudah dibaca di mobile.
   - Hitam (`#050505`) dipakai untuk teks bodi, judul produk, dan ikon, memastikan kontras dan keterbacaan yang baik terhadap latar putih maupun teal/kuning.

## 8. Struktur Website

### 8.1 Homepage
- **Header:** Logo, kolom pencarian, tombol login/daftar, ikon chat.
- **Section Ads:** Ruang iklan baris untuk pengguna yang ingin memasang iklan, atau iklan internal yang bergeser otomatis (carousel/slider).
- **Section Category:** Menampilkan ikon-ikon kategori yang dapat dipilih pengguna untuk menyaring produk.
- **Section Product:** Menampilkan daftar produk — produk milik User Bayar otomatis ditempatkan di posisi paling atas.
- **Footer:** Ikuti kami (Instagram saja), kebijakan privasi, tips aman bertransaksi, pusat bantuan, kategori populer, dan pencarian populer.

### 8.2 Halaman Kategori/Pencarian
*(Diakses saat pengguna klik kategori atau melakukan pencarian dari header)*
- **Header:** Sama seperti homepage.
- **Section Navigation:** Navigasi kategori ditampilkan berbentuk baris horizontal, memudahkan pengguna berpindah antar kategori.
- **Section Main:** Menampilkan produk hasil filter/pencarian — produk milik User Bayar tetap ditempatkan di posisi atas.
- **Footer:** Sama seperti homepage.

### 8.3 Halaman Detail Produk
*(Diakses saat pengguna mengklik salah satu produk)*
- **Header:** Sama seperti homepage.
- **Section Breadcrumb:** Menampilkan jejak navigasi (contoh: Beranda > Kategori > Nama Produk).
- **Section Main** *(layout dua kolom)*:
  - **Content (kanan, 70%):** Galeri gambar produk, detail produk (harga, kondisi, kategori, dll), dan deskripsi produk.
  - **Sidebar (kiri, 30%):**
    - Harga, judul produk, lokasi, tombol bagikan (share), dan tombol favorit (love).
    - Banner iklan rekber internal.
    - Avatar profil penjual, nama penjual, tombol "Chat via WhatsApp", dan tombol "Chat dengan Penjual" (chat dalam aplikasi).
    - Lokasi iklan/penjual.

> **Catatan implementasi:** Struktur halaman kategori/pencarian dan detail produk mengikuti pola frame yang sama dengan homepage (header & footer identik), sehingga komponen `Header` dan `Footer` cukup dibangun sekali dan dipakai ulang (reusable component) di seluruh halaman, konsisten dengan pendekatan efisiensi yang sudah diterapkan pada sistem pengajuan manual di bagian lain PRD ini.
