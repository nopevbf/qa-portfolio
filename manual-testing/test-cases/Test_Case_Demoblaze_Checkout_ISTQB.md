# Test Case — Demoblaze Cart & Checkout (ISTQB)

- **Scope:** Functional & UI Validation — Cart, Checkout, and Catalog Pagination (`https://www.demoblaze.com`)
- **Standard:** ISTQB CTFL v4.0
- **Designed By:** Firman Aji Prasetyo
- **Date:** 2026-12-18

## Legenda

- **Status:** `Pass` | `Fail` | `Blocked` | `Not Tested` | `Skipped`
- **Priority:** `Critical` | `High` | `Medium` | `Low`
- **Severity:** `Critical` | `Major` | `Minor` | `Trivial`

---

## Test Suite 1: Checkout & Payment Validation (Functional)

### CHK-FN-001: Checkout ditolak ketika keranjang (Cart) kosong
- **Modul:** Cart & Checkout
- **Test Objective:** Memastikan sistem memblokir proses Place Order saat tidak ada item di dalam keranjang.
- **Preconditions:** Pengguna berada di halaman `https://www.demoblaze.com/cart.html` dengan keranjang kosong (0 item).
- **Test Technique:** Boundary Value Analysis (BVA — 0 item)
- **Test Step:**
  1. Buka halaman `https://www.demoblaze.com/index.html`.
  2. Klik menu `Cart` tanpa menambahkan produk apa pun.
  3. Klik tombol `Place Order`.
  4. Isi field `Name` dan `Credit card` dengan data sintetik lalu klik `Purchase`.
- **Test Data:** `Name: Test Buyer`, `Credit card: 4111111111111111` (synthetic)
- **Expected Result:** Tombol `Place Order` dinonaktifkan atau sistem memblokir checkout dengan pesan error `"Your cart is empty. Please add an item before placing an order."`
- **Actual Result:** Sistem tetap mengizinkan order diproses dan menampilkan konfirmasi pembelian meskipun keranjang kosong (`BUG-014`).
- **Status:** Fail
- **Priority:** Critical
- **Severity:** Critical

### CHK-FN-002: Validasi input huruf pada field Credit Card
- **Modul:** Checkout Payment Modal
- **Test Objective:** Memastikan field `Credit card` hanya menerima karakter numerik dan menolak karakter alfabet.
- **Preconditions:** Minimal 1 produk demo (misal `Samsung galaxy s6`) sudah ditambahkan ke Cart.
- **Test Technique:** Equivalence Partitioning (partisi invalid — non-numeric)
- **Test Step:**
  1. Buka halaman `Cart` dan klik `Place Order`.
  2. Isi `Name` dengan `Test Buyer`.
  3. Isi `Credit card` dengan karakter alfabet `ABCDEF`.
  4. Klik tombol `Purchase`.
- **Test Data:** `Name: Test Buyer`, `Credit card: ABCDEF`
- **Expected Result:** Sistem menolak submit dan menampilkan pesan validasi `"Please enter a valid numeric credit card number."`
- **Actual Result:** Sistem menerima karakter alfabet tanpa pesan validasi dan menyelesaikan pembelian (`BUG-004`).
- **Status:** Fail
- **Priority:** High
- **Severity:** Major

### CHK-FN-003: Validasi batas panjang digit pada field Credit Card (>19 digit)
- **Modul:** Checkout Payment Modal
- **Test Objective:** Memastikan field `Credit card` membatasi panjang digit sesuai standar kartu (13–19 digit).
- **Preconditions:** Minimal 1 produk sudah berada di Cart dan modal `Place Order` terbuka.
- **Test Technique:** Boundary Value Analysis (BVA — batas atas >19 digit)
- **Test Step:**
  1. Isi `Name` dengan `Test Buyer`.
  2. Isi `Credit card` dengan 35 digit angka sintetik.
  3. Klik tombol `Purchase`.
- **Test Data:** `Credit card: 12345678901234567890123456789012345` (35 digits)
- **Expected Result:** Sistem membatasi input maksimal 19 digit atau menolak submit dengan pesan `"Credit card number must be between 13 and 19 digits."`
- **Actual Result:** Sistem menerima input lebih dari 30 digit tanpa error dan melanjutkan proses checkout (`BUG-006`).
- **Status:** Fail
- **Priority:** High
- **Severity:** Major

### CHK-FN-004: Checkout tanpa login (Guest Session Guard)
- **Modul:** Authentication & Checkout
- **Test Objective:** Memastikan pengguna yang belum login diarahkan untuk login sebelum melakukan checkout.
- **Preconditions:** Pengguna dalam keadaan belum login (guest session).
- **Test Technique:** State Transition Testing (Unauthenticated → Checkout)
- **Test Step:**
  1. Pilih produk apa saja di halaman utama lalu klik `Add to cart`.
  2. Buka halaman `Cart` dan klik `Place Order`.
  3. Lengkapi form synthetic lalu klik `Purchase`.
- **Test Data:** `Name: Guest Synthetic`, `Credit card: 4000123456789010`
- **Expected Result:** Sistem meminta login terlebih dahulu dan menampilkan modal login sebelum memproses order.
- **Actual Result:** Pembelian berhasil diselesaikan tanpa autentikasi (`BUG-008`).
- **Status:** Fail
- **Priority:** High
- **Severity:** Major

### CHK-FN-005: Akurasi tanggal transaksi pada modal konfirmasi pembelian
- **Modul:** Order Confirmation Modal
- **Test Objective:** Memastikan tanggal dan bulan pada notifikasi sukses sesuai dengan tanggal eksekusi aktual.
- **Preconditions:** Pengguna login dengan akun demo dan memiliki minimal 1 item di Cart.
- **Test Technique:** Use Case Testing
- **Test Step:**
  1. Buka `Cart` lalu klik `Place Order`.
  2. Isi form pembayaran dengan data sintetik.
  3. Klik `Purchase` dan verifikasi field `Date` pada modal konfirmasi.
- **Test Data:** Execution date `15/02/2026`, `Name: Test Buyer`, `Credit card: 4000123456789010`
- **Expected Result:** Modal konfirmasi menampilkan tanggal transaksi aktual (`15/02/2026`).
- **Actual Result:** Modal menampilkan bulan kurang 1 (`15/01/2026`, indikasi zero-indexed JavaScript `Date.getMonth()` bug — `BUG-009`).
- **Status:** Fail
- **Priority:** High
- **Severity:** Major

---

## Test Suite 2: Cart Integrity & Catalog Navigation (Functional & UI)

### CRT-FN-006: Pencegahan duplikasi item saat klik cepat pada tombol Add to cart
- **Modul:** Product Detail & Cart
- **Test Objective:** Memastikan klik berulang pada `Add to cart` tidak menghasilkan baris item duplikat tanpa kontrol kuantitas.
- **Preconditions:** Halaman detail produk (`Samsung galaxy s6`) terbuka.
- **Test Technique:** Error Guessing
- **Test Step:**
  1. Klik tombol `Add to cart` sebanyak 3 kali berturut-turut.
  2. Tutup alert konfirmasi lalu buka halaman `Cart`.
  3. Periksa daftar item di keranjang.
- **Test Data:** Produk `Samsung galaxy s6`
- **Expected Result:** Tombol dinonaktifkan sementara selama request diproses atau item digabung dengan kolom quantity yang jelas.
- **Actual Result:** Produk yang sama muncul sebagai baris duplikat berulang tanpa penggabungan kuantitas (`BUG-015`).
- **Status:** Fail
- **Priority:** High
- **Severity:** Major

### CAT-FN-007: Konsistensi filter kategori saat navigasi pagination Next
- **Modul:** Catalog Filter & Pagination
- **Test Objective:** Memastikan filter kategori (misal `Monitors`) tetap aktif ketika menekan tombol `Next`.
- **Preconditions:** Halaman utama `https://www.demoblaze.com/index.html` terbuka.
- **Test Technique:** State Transition Testing
- **Test Step:**
  1. Klik kategori `Monitors` di sidebar kiri.
  2. Verifikasi produk yang tampil hanya kategori Monitors.
  3. Klik tombol `Next` pada pagination di bagian bawah katalog.
- **Test Data:** Kategori `Monitors`
- **Expected Result:** Pagination mempertahankan filter `Monitors` atau menonaktifkan `Next` bila tidak ada halaman berikutnya untuk kategori tersebut.
- **Actual Result:** Sistem me-reset filter dan menampilkan seluruh produk dari semua kategori (`BUG-013`).
- **Status:** Fail
- **Priority:** High
- **Severity:** Major

### CAT-UI-008: Indikator active state pada kategori yang dipilih
- **Modul:** Catalog Sidebar UI
- **Test Objective:** Memastikan kategori yang sedang aktif memiliki visual highlight yang jelas.
- **Preconditions:** Halaman utama terbuka.
- **Test Technique:** Checklist-based Testing (UI/UX)
- **Test Step:**
  1. Klik kategori `Phones`, lalu `Laptops`, lalu `Monitors`.
  2. Amati perubahan style visual pada menu kategori yang dipilih.
- **Test Data:** Kategori `Phones`, `Laptops`, `Monitors`
- **Expected Result:** Kategori aktif menampilkan visual state berbeda (bold, warna aktif, atau background highlight).
- **Actual Result:** Tidak ada perubahan visual yang menandakan kategori aktif (`BUG-012`).
- **Status:** Fail
- **Priority:** Medium
- **Severity:** Minor

---

## Asumsi
- Seluruh pengujian dilakukan pada environment demo publik Demoblaze tanpa akses database backend.
- Data akun dan pembayaran yang digunakan bersifat sintetik dan tidak terkait entitas atau perusahaan mana pun.
