# WebBank — Geliştirici Kullanım Kılavuzu

## İçindekiler

1. [Sistem Gereksinimleri](#1-sistem-gereksinimleri)
2. [Günlük Geliştirme Akışı](#2-günlük-geliştirme-akışı)
3. [MySQL Yönetimi](#3-mysql-yönetimi)
4. [Backend Sunucusu](#4-backend-sunucusu)
5. [Frontend Sunucusu](#5-frontend-sunucusu)
6. [Proje Yapısı](#6-proje-yapısı)
7. [API Referansı](#7-api-referansı)
8. [Veritabanı](#8-veritabanı)
9. [Geliştirme Rehberi](#9-geliştirme-rehberi)
10. [Geliştirilebilecek Özellikler](#10-geliştirilebilecek-özellikler)
11. [Sık Karşılaşılan Sorunlar](#11-sık-karşılaşılan-sorunlar)

---

## 1. Sistem Gereksinimleri

| Araç | Versiyon | Kontrol |
|------|----------|---------|
| Node.js | >= 18 | `node --version` |
| npm | >= 9 | `npm --version` |
| MySQL | >= 8 | `mysql --version` |

---

## 2. Günlük Geliştirme Akışı

Her geliştirme oturumunda sırasıyla şunları çalıştır:

```bash
# 1. MySQL'i başlat (zaten çalışıyorsa geçebilirsin)
sudo systemctl start mysql

# 2. Backend'i başlat (yeni terminal — backend klasöründe)
cd WebProgrammingProject/backend
npm run dev

# 3. Frontend'i başlat (yeni terminal — frontend klasöründe)
cd WebProgrammingProject/frontend
npm start
```

Tarayıcıda → **http://localhost:3000**

> Her iki sunucunun da ayrı terminalde açık kalması gerekir. Backend kapanırsa API çağrıları çalışmaz.

---

## 3. MySQL Yönetimi

### Servis Komutları

```bash
sudo systemctl start mysql      # MySQL'i başlat
sudo systemctl stop mysql       # MySQL'i durdur
sudo systemctl restart mysql    # Yeniden başlat
sudo systemctl status mysql     # Durum kontrolü
```

### MySQL'e Bağlanma

```bash
mysql -u root -p
# Şifre: BankApp@123
```

### Veritabanı Komutları

```sql
-- Veritabanını seç
USE web_banking;

-- Tabloları listele
SHOW TABLES;

-- Tabloyu incele
DESCRIBE users;
DESCRIBE accounts;
DESCRIBE transactions;

-- Kayıtları gör
SELECT * FROM users;
SELECT * FROM accounts;
SELECT * FROM transactions ORDER BY created_at DESC LIMIT 10;

-- Veritabanını sıfırla (dikkat: tüm veriler silinir!)
DROP DATABASE web_banking;
-- Sonra tekrar kur:
-- mysql -u root -p'BankApp@123' < backend/db/schema.sql
```

### Şemayı Yeniden Kur

```bash
mysql -u root -p'BankApp@123' < backend/db/schema.sql
```

---

## 4. Backend Sunucusu

### Çalıştırma

```bash
cd backend

npm run dev    # Geliştirme modu (nodemon — dosya değişince otomatik yeniden başlar)
npm start      # Prodüksiyon modu (nodemon olmadan)
```

### Ortam Değişkenleri (`backend/.env`)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=BankApp@123
DB_NAME=web_banking
JWT_SECRET=webbank_super_secret_jwt_key_2026
JWT_EXPIRES_IN=7d
```

> `.env` dosyasını asla Git'e commit etme.

### API'yi Test Etme (curl ile)

```bash
# Kayıt ol
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ali Veli","email":"ali@test.com","password":"Test123!"}'

# Giriş yap — token alırsın
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ali@test.com","password":"Test123!"}'

# Token ile korumalı endpoint'e istek (TOKEN'ı değiştir)
curl http://localhost:5000/api/accounts \
  -H "Authorization: Bearer TOKEN_BURAYA"
```

> Postman kullanıyorsan `POST http://localhost:5000/api/auth/login` ile token al, sonraki isteklerde `Authorization: Bearer <token>` header'ı ekle.

### Yeni Bağımlılık Ekleme

```bash
cd backend
npm install paket-adi
```

---

## 5. Frontend Sunucusu

### Çalıştırma

```bash
cd frontend
npm start      # http://localhost:3000 — geliştirme modu, hot reload var
npm run build  # Prodüksiyon build'i (dist klasörü oluşur)
```

### Proxy Ayarı

`frontend/package.json` dosyasında şu satır var:

```json
"proxy": "http://localhost:5000"
```

Bu sayede frontend'de `api.get('/accounts')` yazınca otomatik olarak `http://localhost:5000/api/accounts`'a gider. Backend portu değişirse burası güncellenmeli.

### Yeni Bağımlılık Ekleme

```bash
cd frontend
npm install paket-adi
```

---

## 6. Proje Yapısı

```
WebProgrammingProject/
│
├── backend/
│   ├── server.js              → Uygulamanın giriş noktası, tüm route'lar burada bağlanır
│   ├── .env                   → Gizli ayarlar (DB şifresi, JWT key)
│   ├── package.json
│   │
│   ├── config/
│   │   └── db.js              → MySQL bağlantı havuzu (connection pool)
│   │
│   ├── middleware/
│   │   └── auth.js            → JWT doğrulama — korumalı route'lara eklenir
│   │
│   ├── routes/                → Hangi URL hangi controller'a gider
│   │   ├── auth.js
│   │   ├── accounts.js
│   │   ├── transactions.js
│   │   ├── credits.js
│   │   ├── mevduat.js
│   │   └── reports.js
│   │
│   ├── controllers/           → İş mantığı burada, DB sorguları buradan yapılır
│   │   ├── authController.js
│   │   ├── accountController.js
│   │   ├── transactionController.js
│   │   ├── creditController.js
│   │   ├── mevduatController.js
│   │   └── reportController.js
│   │
│   └── db/
│       └── schema.sql         → Tüm tablo tanımları, buradan MySQL'e kurulur
│
└── frontend/
    ├── package.json
    └── src/
        ├── App.js             → Route tanımları ve PrivateRoute koruması
        ├── index.js           → React'in başladığı nokta
        │
        ├── context/
        │   └── AuthContext.js → Global kullanıcı bilgisi (login/logout/token)
        │
        ├── services/
        │   └── api.js         → Tüm API istekleri buradan geçer (token otomatik eklenir)
        │
        ├── components/        → Yeniden kullanılabilir parçalar
        │   ├── Navbar/        → Üst menü çubuğu
        │   ├── Sidebar/       → Sol navigasyon
        │   ├── AccountCard/   → Hesap kutusu kartı
        │   ├── TransactionTable/ → İşlem listesi tablosu
        │   ├── Modal/         → Pop-up pencere
        │   ├── Alert/         → Başarı/hata mesajı
        │   ├── Loader/        → Yükleniyor spinnerı
        │   ├── Chart/         → Aylık işlem grafiği (Chart.js)
        │   ├── Badge/         → Durum etiketi (aktif/bekliyor/iptal)
        │   └── Pagination/    → Sayfalama kontrolü
        │
        └── pages/             → Her URL bir sayfa bileşeni
            ├── Login/
            ├── Register/
            ├── Dashboard/
            ├── Accounts/
            ├── Transactions/
            ├── Transfer/
            ├── Credit/
            ├── Mevduat/
            └── Profile/
```

---

## 7. API Referansı

### Auth

| Method | URL | Açıklama | Auth |
|--------|-----|----------|------|
| POST | `/api/auth/register` | Kayıt ol | Hayır |
| POST | `/api/auth/login` | Giriş yap → token döner | Hayır |
| GET | `/api/auth/me` | Oturum bilgisi | Evet |

### Hesaplar

| Method | URL | Açıklama |
|--------|-----|----------|
| GET | `/api/accounts` | Hesapları listele |
| POST | `/api/accounts` | Yeni hesap aç |
| PUT | `/api/accounts/:id` | Hesap güncelle (durum) |

### İşlemler

| Method | URL | Açıklama |
|--------|-----|----------|
| GET | `/api/transactions?page=1&limit=20` | İşlem geçmişi (sayfalı) |
| POST | `/api/transactions/deposit` | Para yatır |
| POST | `/api/transactions/withdraw` | Para çek |
| POST | `/api/transactions/transfer` | Transfer gönder |

### Kredi

| Method | URL | Açıklama |
|--------|-----|----------|
| GET | `/api/credits` | Kredileri listele |
| POST | `/api/credits` | Başvuru yap |
| PUT | `/api/credits/:id` | Güncelle |
| DELETE | `/api/credits/:id` | İptal et |

### Mevduat

| Method | URL | Açıklama |
|--------|-----|----------|
| GET | `/api/mevduat` | Mevduatları listele |
| POST | `/api/mevduat` | Yeni mevduat aç |
| PUT | `/api/mevduat/:id` | Güncelle |
| DELETE | `/api/mevduat/:id` | İptal et (iade ile) |

### Raporlar (Gelişmiş SQL)

| Method | URL | Açıklama |
|--------|-----|----------|
| GET | `/api/reports/monthly-summary` | GROUP BY — Aylık işlem özeti |
| GET | `/api/reports/user-balances` | JOIN + GROUP BY — Kullanıcı bakiyeleri |

---

## 8. Veritabanı

### Tablo İlişkileri

```
users (1) ──────< accounts (N)
users (1) ──────< transactions (N)
users (1) ──────< credits (N)
users (1) ──────< mevduat (N)
accounts (1) ───< transactions (N)   [hem kaynak hem hedef]
accounts (1) ───< credits (N)
accounts (1) ───< mevduat (N)
```

### Kritik Sütunlar

```sql
-- accounts.status → 'active' | 'frozen' | 'closed'
-- transactions.type → 'deposit' | 'withdraw' | 'transfer_in' | 'transfer_out'
-- credits.status → 'pending' | 'active' | 'paid' | 'cancelled'
-- mevduat.status → 'active' | 'matured' | 'cancelled'
```

### Yeni Tablo / Sütun Ekleme

1. `backend/db/schema.sql` dosyasına yeni `CREATE TABLE` veya `ALTER TABLE` ekle
2. İlgili controller'ı `backend/controllers/` altında oluştur
3. Route'u `backend/routes/` altında oluştur
4. `backend/server.js` içinde `app.use('/api/yeni', require('./routes/yeni'))` satırı ekle

---

## 9. Geliştirme Rehberi

### Yeni Sayfa Eklemek

```bash
# 1. Klasörü oluştur
mkdir frontend/src/pages/YeniSayfa

# 2. Bileşeni oluştur
touch frontend/src/pages/YeniSayfa/YeniSayfa.js
```

`App.js` içine route ekle:
```jsx
import YeniSayfa from './pages/YeniSayfa/YeniSayfa';
// Routes içine:
<Route path="/yeni" element={<PrivateRoute><YeniSayfa /></PrivateRoute>} />
```

`Sidebar.js` içine link ekle:
```js
{ to: '/yeni', label: 'Yeni Sayfa', icon: '⭐' },
```

### Yeni API Endpoint'i Eklemek

`backend/controllers/ornekController.js`:
```js
const pool = require('../config/db');

const getOrnek = async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM tablo WHERE user_id = ?', [req.user.id]);
  res.json(rows);
};

module.exports = { getOrnek };
```

`backend/routes/ornek.js`:
```js
const router = require('express').Router();
const { getOrnek } = require('../controllers/ornekController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', getOrnek);

module.exports = router;
```

`backend/server.js`:
```js
app.use('/api/ornek', require('./routes/ornek'));
```

### Frontend'den API Çağırma

```js
import api from '../../services/api';

// GET
const { data } = await api.get('/accounts');

// POST
const { data } = await api.post('/transactions/deposit', { account_id: 1, amount: 500 });

// DELETE
await api.delete(`/credits/${id}`);
```

> `api.js` token'ı otomatik ekler, ayrıca yazmana gerek yok.

---

## 10. Geliştirilebilecek Özellikler

### Öncelikli (Proje notu için kritik)

| Özellik | Nerede | Açıklama |
|---------|--------|----------|
| Profil güncelleme (PUT) | `authController.js` + `Profile.js` | `PUT /api/auth/profile` endpoint'i eksik |
| Hesap dondurma/kapatma | `Accounts.js` | UI'da buton yok, backend hazır |
| Taksit ödeme butonu | `Credit.js` | `paid_installments` artırma akışı eksik |
| Mevduat olgunlaşma | `mevduatController.js` | Vade dolduğunda otomatik iade yok |

### İyileştirme Fırsatları

| Kategori | Öneri |
|----------|-------|
| **Güvenlik** | Input validation (express-validator), rate limiting (express-rate-limit) |
| **UX** | Form alanlarında anlık hata mesajı (validation), işlem onay ekranı |
| **Dashboard** | Pasta grafik (harcama kategorileri), bakiye değişim trendi |
| **Hesap detayı** | Hesap ID'ye göre filtrelenmiş işlem listesi (`/transactions?account_id=X`) |
| **Bildirimler** | Toast notification (react-toastify) — alert component'i bununla değiştir |
| **Arama & Filtre** | Transactions sayfasında tarih aralığı, tür filtresi |
| **Responsive** | Mobil görünüm — sidebar hamburger menüye dönüştürülmeli |
| **Admin Panel** | Tüm kullanıcıları listeleme, kredi onaylama (ders SQL sorgusu için güzel) |
| **PDF/Excel** | İşlem geçmişini dışa aktarma |
| **Döviz** | USD/EUR hesapları için anlık kur gösterimi |

### Gelişmiş SQL Sorgusu Fırsatları

Proje yönergesinde "en az 4 gelişmiş SQL sorgusu" isteniyor. Şu an 5 sorgu var ama bunları UI'a da yansıtmak daha iyi not getirir:

```sql
-- Öneri 1: HAVING ile çok işlem yapan hesaplar (yeni rapor sayfası)
SELECT account_id, COUNT(*) AS islem_sayisi
FROM transactions
GROUP BY account_id
HAVING islem_sayisi > 5;

-- Öneri 2: Alt sorgu ile ortalama üzeri krediler
SELECT * FROM credits
WHERE amount > (SELECT AVG(amount) FROM credits);

-- Öneri 3: Aktif mevduatı olan kullanıcılar (dashboard widget)
SELECT name FROM users WHERE id IN (
  SELECT DISTINCT user_id FROM mevduat WHERE status = 'active'
);
```

---

## 11. Sık Karşılaşılan Sorunlar

### Backend başlamıyor

```bash
# Hata: connect ECONNREFUSED 127.0.0.1:3306
# Çözüm: MySQL çalışmıyor
sudo systemctl start mysql

# Hata: ER_ACCESS_DENIED_ERROR
# Çözüm: .env dosyasındaki şifre yanlış
cat backend/.env
```

### Frontend API isteği başarısız

```bash
# Tarayıcı konsolunda: "Network Error" veya 404
# Sebep 1: Backend çalışmıyor → cd backend && npm run dev
# Sebep 2: Proxy ayarı yanlış → frontend/package.json içinde "proxy": "http://localhost:5000" olmalı
```

### MySQL şema hatası

```bash
# Veritabanını tamamen sıfırla ve yeniden kur
mysql -u root -p'BankApp@123' -e "DROP DATABASE IF EXISTS web_banking;"
mysql -u root -p'BankApp@123' < backend/db/schema.sql
```

### Port zaten kullanımda

```bash
# 5000 portunu kullanan process'i bul ve öldür
kill $(lsof -t -i:5000)

# 3000 portunu kullanan process
kill $(lsof -t -i:3000)
```

### node_modules bozuldu

```bash
# Backend
cd backend && rm -rf node_modules package-lock.json && npm install

# Frontend
cd frontend && rm -rf node_modules package-lock.json && npm install
```

---

## Hızlı Başlangıç Özeti

```bash
# Terminal 1 — MySQL + Backend
sudo systemctl start mysql
cd ~/Desktop/School/WebProgramming/WebProgrammingProject/backend
npm run dev

# Terminal 2 — Frontend
cd ~/Desktop/School/WebProgramming/WebProgrammingProject/frontend
npm start

# Tarayıcı
open http://localhost:3000
```
