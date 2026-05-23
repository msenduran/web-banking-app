# Web Tabanlı İnternet Bankacılık Uygulaması

**Ders:** Web Programlama
**Öğretim Üyesi:** Doç. Dr. Pelin Görgel
**Teslim Tarihi:** 27 Haziran 2026

Para çekme, yatırma, havale, kredi ve mevduat işlemlerini kapsayan tam yığın (full-stack) internet bankacılığı uygulaması.

---

## İçindekiler

1. [Teknoloji Yığını](#teknoloji-yığını)
2. [Ön Gereksinimler (Prerequisites)](#ön-gereksinimler-prerequisites)
3. [Kurulum](#kurulum)
4. [Çalıştırma](#çalıştırma)
5. [Proje Yapısı](#proje-yapısı)
6. [Sayfalar](#sayfalar)
7. [Veritabanı Tabloları](#veritabanı-tabloları)
8. [Ortam Değişkenleri](#ortam-değişkenleri)
9. [API Uç Noktaları](#api-uç-noktaları)
10. [Sorun Giderme](#sorun-giderme)

---

## Teknoloji Yığını

| Katman      | Teknoloji                                       |
|-------------|-------------------------------------------------|
| Frontend    | React 18, React Router 6, Bootstrap 5, Chart.js |
| Backend     | Node.js, Express.js                             |
| Veritabanı  | MySQL 8                                         |
| Auth        | JWT (JSON Web Token), bcryptjs                  |
| HTTP        | Axios                                           |

---

## Ön Gereksinimler (Prerequisites)

Projeyi çalıştırmadan önce aşağıdaki yazılımların **sisteminizde kurulu** olması gerekir:

### Zorunlu

| Yazılım     | Minimum Sürüm | Kontrol Komutu     | İndirme                                            |
|-------------|---------------|--------------------|----------------------------------------------------|
| **Node.js** | 18.x veya üstü| `node --version`   | https://nodejs.org/                                |
| **npm**     | 9.x veya üstü | `npm --version`    | Node.js ile birlikte gelir                         |
| **MySQL**   | 8.0 veya üstü | `mysql --version`  | https://dev.mysql.com/downloads/mysql/             |
| **Git**     | herhangi bir  | `git --version`    | https://git-scm.com/downloads                      |

### Önerilen

- **MySQL Workbench** veya **DBeaver** — veritabanını görsel olarak yönetmek için
- **Postman** veya **Insomnia** — API uç noktalarını test etmek için
- **VS Code** — düzenleyici olarak (ESLint, Prettier eklentileriyle)
- Modern bir tarayıcı: **Chrome / Firefox / Edge** (güncel sürüm)

### Sistem Gereksinimleri

- **İşletim Sistemi:** Windows 10+, macOS 11+, veya Linux (Ubuntu 20.04+ önerilir)
- **RAM:** En az 4 GB (8 GB önerilir)
- **Disk:** ~500 MB boş alan (node_modules dahil)
- **Boş portlar:** `3000` (frontend), `5000` (backend), `3306` (MySQL)

---

## Kurulum

### 1. Repoyu Klonla

```bash
git clone https://github.com/msenduran/web-banking-app.git
cd web-banking-app
```

### 2. Veritabanını Oluştur

MySQL servisinin çalıştığından emin ol, ardından şemayı uygula:

```bash
mysql -u root -p < backend/db/schema.sql
```

Bu komut `web_banking` adlı veritabanını ve tüm tabloları oluşturur.

### 3. Backend Bağımlılıklarını Kur

```bash
cd backend
npm install
```

### 4. Backend `.env` Dosyasını Oluştur

```bash
cp .env.example .env
```

Ardından `.env` dosyasını kendi MySQL bilgilerinle düzenle (bkz. [Ortam Değişkenleri](#ortam-değişkenleri)).

### 5. Frontend Bağımlılıklarını Kur

```bash
cd ../frontend
npm install
```

---

## Çalıştırma

İki ayrı terminal aç:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev      # nodemon ile (geliştirme)
# veya
npm start        # düz node ile (prodüksiyon)
```
Backend `http://localhost:5000` üzerinde çalışır.

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
```
Frontend `http://localhost:3000` üzerinde otomatik olarak tarayıcıda açılır.

---

## Proje Yapısı

```
web-banking-app/
├── backend/                  # Node.js + Express API
│   ├── config/
│   │   └── db.js             # MySQL bağlantısı
│   ├── controllers/          # İş mantığı (6 controller)
│   ├── middleware/           # JWT auth middleware
│   ├── routes/               # API rotaları (6 dosya)
│   ├── db/
│   │   └── schema.sql        # Veritabanı şeması
│   ├── .env.example          # Örnek env dosyası
│   ├── package.json
│   └── server.js             # Giriş noktası
├── frontend/                 # React uygulaması
│   ├── public/
│   └── src/
│       ├── components/       # Yeniden kullanılabilir bileşenler (11 klasör)
│       ├── pages/            # 9 sayfa bileşeni
│       ├── context/          # AuthContext (global state)
│       ├── services/         # api.js (axios instance)
│       ├── utils/
│       ├── App.js
│       └── index.js
├── .gitignore
├── README.md                 # Bu dosya
├── GEREKSINIMLER.md          # Detaylı proje gereksinimleri
├── KULLANIM_KILAVUZU.md      # Son kullanıcı kılavuzu
└── TEKNOLOJILER.md           # Kullanılan teknolojiler özeti
```

---

## Sayfalar

| # | Sayfa         | Rota              | Açıklama                              |
|---|---------------|-------------------|---------------------------------------|
| 1 | Login         | `/login`          | Kullanıcı girişi                      |
| 2 | Register      | `/register`       | Yeni hesap oluşturma                  |
| 3 | Dashboard     | `/`               | Ana panel, özet bilgiler, grafikler   |
| 4 | Accounts      | `/accounts`       | Hesaplar listesi, CRUD                |
| 5 | Transactions  | `/transactions`   | İşlem geçmişi, filtreleme             |
| 6 | Transfer      | `/transfer`       | Havale / EFT                          |
| 7 | Credit        | `/credit`         | Kredi başvurusu ve takibi             |
| 8 | Mevduat       | `/mevduat`        | Vadeli mevduat işlemleri              |
| 9 | Profile       | `/profile`        | Profil düzenleme, şifre değiştirme    |

---

## Veritabanı Tabloları

| # | Tablo         | İçerik                              |
|---|---------------|-------------------------------------|
| 1 | `users`       | Kullanıcı bilgileri (hash'li şifre) |
| 2 | `accounts`    | Banka hesapları (TL/USD/EUR)        |
| 3 | `transactions`| Tüm para hareketleri                |
| 4 | `credits`     | Kredi kayıtları                     |
| 5 | `mevduat`     | Vadeli mevduat kayıtları            |

---

## Ortam Değişkenleri

`backend/.env` dosyasında aşağıdaki değişkenler tanımlı olmalı:

| Değişken         | Açıklama                          | Örnek                              |
|------------------|-----------------------------------|------------------------------------|
| `PORT`           | Backend portu                     | `5000`                             |
| `DB_HOST`        | MySQL host                        | `localhost`                        |
| `DB_USER`        | MySQL kullanıcı adı               | `root`                             |
| `DB_PASSWORD`    | MySQL parolası                    | `your_password`                    |
| `DB_NAME`        | Veritabanı adı                    | `web_banking`                      |
| `JWT_SECRET`     | JWT imzalama anahtarı (gizli!)    | en az 32 karakter rastgele string  |
| `JWT_EXPIRES_IN` | Token geçerlilik süresi           | `7d`                               |

> ⚠️ **`.env` dosyası `.gitignore`'a dahildir** — asla GitHub'a push etme.

---

## API Uç Noktaları

Tüm uç noktalar `/api` ön ekiyle başlar.

| Yöntem | Rota                     | Açıklama                       | Auth |
|--------|--------------------------|--------------------------------|------|
| POST   | `/api/auth/register`     | Yeni kullanıcı kaydı           | ✗    |
| POST   | `/api/auth/login`        | Giriş, JWT döner               | ✗    |
| GET    | `/api/accounts`          | Kullanıcının hesapları         | ✓    |
| POST   | `/api/accounts`          | Yeni hesap aç                  | ✓    |
| GET    | `/api/transactions`      | İşlem geçmişi                  | ✓    |
| POST   | `/api/transactions/transfer` | Havale işlemi              | ✓    |
| GET    | `/api/credits`           | Kredi listesi                  | ✓    |
| POST   | `/api/credits`           | Kredi başvurusu                | ✓    |
| GET    | `/api/mevduat`           | Mevduat listesi                | ✓    |
| POST   | `/api/mevduat`           | Yeni mevduat aç                | ✓    |
| GET    | `/api/reports/summary`   | Dashboard özet verileri        | ✓    |

---

## Sorun Giderme

**MySQL'e bağlanamıyor?**
- MySQL servisinin çalıştığını kontrol et: `sudo systemctl status mysql` (Linux) veya Services (Windows).
- `.env` dosyasındaki `DB_USER` / `DB_PASSWORD` doğru mu?

**Port 5000 ya da 3000 dolu?**
- `lsof -i:5000` veya `netstat -ano | findstr :5000` ile süreci bul ve kapat, ya da `.env`'de `PORT`'u değiştir.

**`npm install` çok yavaş?**
- Önbelleği temizle: `npm cache clean --force`
- Veya `pnpm` / `yarn` kullan.

**JWT hataları?**
- `.env`'deki `JWT_SECRET` boş olmamalı.
- Token süresi dolduysa yeniden giriş yap.

---

## Lisans

Eğitim amaçlı proje — İstanbul Üniversitesi-Cerrahpaşa, Web Programlama dersi.
