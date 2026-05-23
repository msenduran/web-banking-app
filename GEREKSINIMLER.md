# Proje Gereksinimleri Kontrol Listesi

## Zorunlu Kurallar (Yönergeden)

- [ ] En az **5 tablo** (veritabanı)
- [ ] En az **7 ayrı sayfa/ekran**
- [ ] En az **10 farklı çeşit component**
- [ ] **Login sayfası** (kullanıcı girişi)
- [ ] **Ekleme, silme, güncelleme** veritabanı işlemleri
- [ ] En az **4 gelişmiş SQL sorgusu** (iç içe sorgu, GROUP BY vb.)
- [ ] **Bootstrap, React, Node.js** kullanımı
- [ ] Teslim: **27 Haziran 2026**
- [ ] Teslimde tüm dosyalar + **sesli sunum videosu**

---

## Veritabanı Tabloları (5/5)

| # | Tablo        | CRUD  | Açıklama                             |
|---|--------------|-------|--------------------------------------|
| 1 | users        | C R U | Kullanıcı adı, email, parola hash    |
| 2 | accounts     | C R U | Hesap no, bakiye, tür (vadesiz/vadeli)|
| 3 | transactions | C R   | Tarih, tutar, tür, kaynak/hedef hesap|
| 4 | credits      | C R U D | Tutar, faiz, taksit, durum         |
| 5 | mevduat      | C R U D | Tutar, vade, faiz oranı, durum     |

---

## Sayfalar (9/7+)

| # | Sayfa        | İşlem        | Açıklama                           |
|---|--------------|--------------|------------------------------------|
| 1 | Login        | -            | Email + parola girişi              |
| 2 | Register     | CREATE       | Yeni kullanıcı kaydı               |
| 3 | Dashboard    | READ         | Özet: bakiye, son işlemler, grafik |
| 4 | Accounts     | READ, UPDATE | Hesap listesi, bakiye güncelleme   |
| 5 | Transactions | READ, CREATE | Para çekme / yatırma               |
| 6 | Transfer     | CREATE       | Hesaplar arası transfer (EFT/havale)|
| 7 | Credit       | C R U D      | Kredi başvuru, listeleme, iptal    |
| 8 | Mevduat      | C R U D      | Vadeli mevduat aç/kapat            |
| 9 | Profile      | READ, UPDATE | Kullanıcı bilgileri güncelleme     |

---

## React Component'leri (10+)

| # | Component        | Kullanıldığı Sayfa            |
|---|------------------|-------------------------------|
| 1 | Navbar           | Tüm sayfalar                  |
| 2 | Sidebar          | Dashboard ve alt sayfalar     |
| 3 | AccountCard      | Dashboard, Accounts           |
| 4 | TransactionTable | Transactions, Dashboard       |
| 5 | Modal            | Credit, Mevduat, Accounts     |
| 6 | Alert            | Tüm form sayfaları            |
| 7 | Loader           | API bekleme durumları         |
| 8 | Chart            | Dashboard                     |
| 9 | Form             | Register, Transfer, Credit    |
| 10| Badge            | Credit/Mevduat durum etiketleri|
| 11| PrivateRoute     | Auth korumalı sayfalar        |
| 12| Pagination       | Transactions listesi          |

---

## Gelişmiş SQL Sorguları (4+)

### 1. GROUP BY — Aylık İşlem Özeti
```sql
SELECT 
    DATE_FORMAT(created_at, '%Y-%m') AS ay,
    SUM(CASE WHEN type = 'deposit' THEN amount ELSE 0 END) AS toplam_yatirma,
    SUM(CASE WHEN type = 'withdraw' THEN amount ELSE 0 END) AS toplam_cekme,
    COUNT(*) AS islem_sayisi
FROM transactions
WHERE user_id = ?
GROUP BY ay
ORDER BY ay DESC;
```

### 2. Alt Sorgu — Ortalamanın Üzerindeki Kredi Hesapları
```sql
SELECT u.name, c.amount, c.interest_rate
FROM credits c
JOIN users u ON c.user_id = u.id
WHERE c.amount > (
    SELECT AVG(amount) FROM credits WHERE status = 'active'
);
```

### 3. JOIN + GROUP BY — Kullanıcı Bazlı Toplam Bakiye
```sql
SELECT 
    u.name,
    u.email,
    COUNT(a.id) AS hesap_sayisi,
    SUM(a.balance) AS toplam_bakiye
FROM users u
LEFT JOIN accounts a ON u.id = a.user_id
GROUP BY u.id, u.name, u.email
ORDER BY toplam_bakiye DESC;
```

### 4. İç İçe Sorgu — Aktif Mevduatı Olan Kullanıcılar
```sql
SELECT name, email
FROM users
WHERE id IN (
    SELECT DISTINCT user_id
    FROM mevduat
    WHERE status = 'active' AND maturity_date > NOW()
);
```

### 5. HAVING — Çok İşlem Yapan Hesaplar
```sql
SELECT account_id, COUNT(*) AS islem_sayisi, SUM(amount) AS toplam_hacim
FROM transactions
GROUP BY account_id
HAVING islem_sayisi > 10
ORDER BY toplam_hacim DESC;
```

---

## API Endpoint'leri (Planlanan)

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/auth/me`

### Accounts
- `GET    /api/accounts`
- `POST   /api/accounts`
- `PUT    /api/accounts/:id`

### Transactions
- `GET  /api/transactions`
- `POST /api/transactions/deposit`
- `POST /api/transactions/withdraw`
- `POST /api/transactions/transfer`

### Credits
- `GET    /api/credits`
- `POST   /api/credits`
- `PUT    /api/credits/:id`
- `DELETE /api/credits/:id`

### Mevduat
- `GET    /api/mevduat`
- `POST   /api/mevduat`
- `PUT    /api/mevduat/:id`
- `DELETE /api/mevduat/:id`

### Reports (Gelişmiş SQL)
- `GET /api/reports/monthly-summary`
- `GET /api/reports/user-balances`
