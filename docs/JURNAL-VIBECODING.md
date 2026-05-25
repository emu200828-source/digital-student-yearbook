# JURNAL VIBECODING — Digital Student Yearbook

**Nama:** Imu Abdurroofi

**Nama Proyek:** Digital Student Yearbook

**Tanggal:** Mei 2026

---

## 1. Definisi Stack & Arsitektur

Project ini adalah aplikasi web React JS yang dibuat pake Vite biar cepet. Aku milih React karena udah familiar dari pelajaran RPL dan banyak dokumentasinya.

**Stack yang dipake:**
- **React JS 19** — library utama buat UI
- **Vite** — bundler yang ringan dan cepet
- **react-router-dom** — buat navigasi antar halaman
- **react-icons** — biar gak perlu repot cari icon
- **framer-motion** — buat animasi yang smooth
- **CSS biasa** — styling manual tanpa framework biar lebih paham

**Arsitektur folder:**
- `src/components/` buat komponen reusable kayak Navbar sama StudentCard
- `src/pages/` buat halaman utama (Home, Students, About)
- `src/data/` buat nyimpen data array of objects siswa
- `src/styles/` buat file CSS yang dipisah per komponen
- `docs/` buat jurnal tugas

Alur aplikasi: user buka website -> liat home page -> bisa klik tombol ke halaman students -> liat kartu siswa -> bisa search dan filter -> bisa baca tentang project di halaman about.

---

## 2. Strategi Prompting

Pas ngerjain project ini, aku pakai pendekatan vibecoding alias bikin step by step sambil santai tapi tetap terstruktur. Strateginya:

1. **Minta template dulu** — suruh AI bikin struktur Vite + React biar gak setup manual
2. **Install dependency** — langsung minta instal react-router-dom, react-icons, framer-motion
3. **Bikin data dulu** — sebelum ngapa-ngapain, siapin array of objects siswa biar ada data yang bisa di-render
4. **Komponen dari kecil ke besar** — bikin Navbar dulu, terus StudentCard, baru halaman-halamannya
5. **Styling belakangan** — fokus ke logika dan struktur dulu, baru aesthetic
6. **Test jalan** — terakhir coba `npm run dev` buat mastiin gak error

Prompt yang kupake mostly bahasa Indonesia campur Inggris, karena lebih enak buat ngejelasin konteks tugas SKL.

---

## 3. Log Problem Solving

Selama ngoding, ada beberapa masalah yang muncul:

**Masalah 1: Navbar hamburger gak muncul di mobile**
- Gejala: pas ukuran HP, tombol menu gak keliatan
- Penyebab: CSS media query-nya salah, aku pake `display: none` di class yang salah
- Solusi: pindahin `display: none` ke `.navbar-hamburger` di desktop, dan `.navbar-links` di mobile

**Masalah 2: Filter kelas double**
- Gejala: ada 2 filter "XII RPL 1" setelah search
- Penyebab: awalnya datanya ada duplikat, terus pas pake `new Set()` langsung beres
- Solusi: pake `new Set()` buat ngambil unique values dari class

**Masalah 3: Animasi framer-motion error di console**
- Gejala: warning "Invalid prop `initial` supplied to `motion.div`"
- Penyebab: typo, ketinggalan kurung atau keyword yang salah
- Solusi: benerin syntax sesuai dokumentasi framer-motion

**Masalah 4: Horizontal scroll muncul**
- Gejala: ada scroll ke kanan di halaman home
- Penyebab: background circle yang kepanjangan
- Solusi: kasih `overflow-x: hidden` di body dan `.home`

---

## 4. Refleksi Pribadi

Project ini seru banget. Awalnya agak bingung karena harus bikin dari nol tanpa Tailwind, tapi ternyata CSS biasa juga enak kalo udah terbiasa. Yang paling aku suka itu bikin StudentCard karena bisa eksperimen sama efek glow dan hover.

Framer Motion itu keren banget sih, bikin website keliatan premium tanpa perlu banyak effort. Cuma butuh `<motion.div>` dikasih props `initial` sama `animate`, udah langsung keliatan smooth.

Kendala terbesar adalah ngatur responsive grid biar rapi di semua ukuran layar. Tapi setelah pake `auto-fill` sama `minmax`, jadi lebih gampang.

Kesimpulannya, project ini ngajarin aku:
- Cara struktur project React yang rapi
- Pentingnya pisahin data, komponen, sama styling
- Gimana cara pake array of objects dan map() di React
- Animasi itu gak sesulit yang dibayangin

Overall, puas sama hasilnya. Aplikasi bisa jalan, responsive, dan aesthetic. Cocok buat portofolio RPL.
