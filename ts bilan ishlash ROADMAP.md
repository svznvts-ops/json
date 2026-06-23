# JSONPlaceholder bilan Foydalanuvchi va Postlar Boshqaruv Tizimi — Yo'l Xaritasi

## Loyiha haqida

HTML, Tailwind CSS va TypeScript yordamida JSONPlaceholder API bilan ishlaydigan, foydalanuvchilar ro'yxatini, foydalanuvchi ID bo'yicha tafsilotlarni va har bir foydalanuvchining postlarini ko'rsatuvchi web-ilova. Node.js orqali professional build muhitida ishlab chiqiladi.

**API manbasi:** `https://jsonplaceholder.typicode.com`
- `GET /users` — barcha foydalanuvchilar ro'yxati
- `GET /users/:id` — bitta foydalanuvchi
- `GET /posts?userId=:id` — foydalanuvchiga tegishli postlar

---

## Texnologiyalar steki

| Texnologiya | Vazifasi |
|---|---|
| TypeScript | Tipdagi xavfsiz biznes-logika |
| HTML5 | Markup struktura |
| Tailwind CSS | Stillashtirish |
| Vite | Dev server va bundler |
| Node.js + npm | Paket boshqaruvi va skriptlar |
| Fetch API | HTTP so'rovlar |

---

## Bosqich 1 — Loyihani sozlash

1. Node.js (LTS versiya) o'rnatilganini tekshiring: `node -v`, `npm -v`
2. Vite orqali TypeScript shabloni yarating:
   ```bash
   npm create vite@latest user-posts-app -- --template vanilla-ts
   cd user-posts-app
   npm install
   ```
3. Tailwind CSS o'rnatish:
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   
   ```
4. `tailwind.config.js` ichida `content` yo'llarini sozlang:
   ```js
   content: ["./index.html", "./src/**/*.{ts,tsx}"]
   ```
5. `src/style.css` ga Tailwind direktivalarini qo'shing:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

---

## Bosqich 2 — Loyiha tuzilmasini yaratish

```
user-posts-app/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── src/
    ├── main.ts
    ├── style.css
    ├── types/
    │   └── index.ts
    ├── api/
    │   └── jsonPlaceholder.ts
    ├── components/
    │   ├── UserList.ts
    │   ├── UserDetail.ts
    │   └── PostList.ts
    └── utils/
        └── dom.ts
```

---

## Bosqich 3 — Tip (interface) larni aniqlash

`src/types/index.ts` faylida quyidagi interfeyslarni yaratish:

- `User` — id, name, username, email, address, company va boshqalar
- `Post` — id, userId, title, body
- `ApiError` — xato holatlari uchun

---

## Bosqich 4 — API qatlamini qurish

`src/api/jsonPlaceholder.ts`:

- `getUsers(): Promise<User[]>` — barcha foydalanuvchilarni olish
- `getUserById(id: number): Promise<User>` — bitta foydalanuvchi
- `getPostsByUserId(userId: number): Promise<Post[]>` — foydalanuvchi postlari
- Fetch wrapper funksiyasi: status kodlarini tekshirish, JSON parse qilish, xatolarni `try/catch` bilan ushlab olish

---

## Bosqich 5 — UI komponentlarini yaratish (Tailwind bilan)

### 5.1 Foydalanuvchilar ro'yxati (UserList)
- Grid/Card layout (`grid grid-cols-1 md:grid-cols-3 gap-4`)
- Har bir kartochka: ism, email, shahar
- Bosilganda foydalanuvchi ID orqali tafsilotlar sahifasiga/bo'limiga o'tish

### 5.2 Foydalanuvchi tafsilotlari (UserDetail)
- To'liq ma'lumot: ism, email, telefon, manzil, kompaniya
- "Postlarini ko'rish" tugmasi

### 5.3 Postlar ro'yxati (PostList)
- Tanlangan foydalanuvchining barcha postlari
- Har bir post — sarlavha (title) va matn (body)
- "Orqaga" tugmasi bilan foydalanuvchilar ro'yxatiga qaytish

---

## Bosqich 6 — Holat boshqaruvi va navigatsiya

- Oddiy SPA logika: bir nechta "view" (ko'rinish) o'rtasida almashtirish
- `data-view` atributlari yoki shartli render funksiyalari orqali bo'limlarni ko'rsatish/yashirish
- Yuklanish holati (loading spinner) va xato holatini (error message) Tailwind bilan ko'rsatish

---

## Bosqich 7 — Loading va Error State'lar

- Har bir API chaqiruvi uchun:
  - `loading` — "Yuklanmoqda..." matni yoki spinner animatsiyasi (`animate-spin`)
  - `error` — qizil rangli xabar bloki (`bg-red-100 text-red-700`)
  - `empty` — "Ma'lumot topilmadi" holati

---

## Bosqich 8 — Responsiv dizayn

- Mobil birinchi (`mobile-first`) yondashuv
- Tailwind breakpointlari: `sm`, `md`, `lg`
- Kartochkalar, navigatsiya va matnlar barcha ekran o'lchamlarida moslashuvchi bo'lishi kerak

---

## Bosqich 9 — Kodni tozalash va optimallashtirish

- TypeScript `strict` rejimini yoqish (`tsconfig.json`)
- Takrorlanuvchi DOM-yaratish kodlarini `utils/dom.ts` ga chiqarish
- ESLint + Prettier qo'shish (ixtiyoriy, lekin tavsiya etiladi):
  ```bash
  npm install -D eslint prettier eslint-config-prettier
  ```

---

## Bosqich 10 — Build va Deploy

```bash
npm run build      # production build (dist/ papkasi)
npm run preview    # build natijasini lokal ko'rish
```

**Deploy variantlari:**
- Vercel
- Netlify
- GitHub Pages

---

## Qo'shimcha rivojlanish g'oyalari (ixtiyoriy)

- Qidiruv/filtr maydoni (ism yoki email bo'yicha)
- Saralash (sorting) — ism yoki ID bo'yicha
- Pagination yoki "Load more" tugmasi postlar uchun
- Har bir post uchun izohlarni (`GET /posts/:id/comments`) ko'rsatish
- Dark mode (Tailwind `dark:` klasslari)

---

## Yakuniy natija

Foydalanuvchi ilovani ochganda:
1. Foydalanuvchilar ro'yxatini ko'radi (JSONPlaceholder'dan olingan)
2. Foydalanuvchiga bosganda — uning to'liq ma'lumotlari va shu foydalanuvchiga tegishli barcha postlar ko'rinadi
3. Hamma narsa Tailwind CSS bilan chiroyli, responsiv ko'rinishda taqdim etiladi
4. TypeScript orqali kod xavfsiz va kengaytiriladigan bo'ladi
